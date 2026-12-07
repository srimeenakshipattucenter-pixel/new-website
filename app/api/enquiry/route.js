import nodemailer from 'nodemailer';
import { maxBytes, maxPhotos, photoTypes, validPhone } from '../../validation';

export const runtime = 'nodejs';

function matchesImage(bytes, type) {
  if (type === 'image/jpeg') return bytes.subarray(0, 3).equals(Buffer.from([255,216,255]));
  if (type === 'image/png') return bytes.subarray(0, 8).equals(Buffer.from([137,80,78,71,13,10,26,10]));
  return bytes.toString('ascii',0,4)==='RIFF' && bytes.toString('ascii',8,12)==='WEBP';
}

export async function POST(request) {
  const fail = (message, status) => Response.json({ message }, { status });
  const length = Number(request.headers.get('content-length'));
  if (length > maxBytes + 30_000) return fail('Photos must be 4 MB total or less.',413);
  let data;
  try {
    const chunks = [];
    let bytes = 0;
    if (!request.body) return fail('The enquiry was empty.',400);
    for await (const chunk of request.body) {
      bytes += chunk.byteLength;
      if (bytes > maxBytes + 30_000) return fail('Photos must be 4 MB total or less.',413);
      chunks.push(chunk);
    }
    data = await new Response(Buffer.concat(chunks), {headers: {'content-type': request.headers.get('content-type') || ''}}).formData();
  } catch {
    return fail('The enquiry could not be read.',400);
  }
  const rawName = data.get('name');
  const name = typeof rawName === 'string' ? rawName.trim() : '';
  const mobile = data.get('mobile');
  if (!name || name.length > 100 || typeof mobile !== 'string' || mobile.length > 20 || !validPhone(mobile)) return fail('Enter your name and a valid Indian mobile number.',400);
  const photos = data.getAll('photos');
  if (photos.length > maxPhotos || photos.some(file=>typeof file==='string' || !photoTypes.includes(file.type) || !file.size) || photos.reduce((total,file)=>total+file.size,0)>maxBytes) return fail('Choose up to 5 JPG, PNG or WebP photos, up to 4 MB total.',400);
  const attachments = [];
  for (const photo of photos) {
    const content = Buffer.from(await photo.arrayBuffer());
    if (!matchesImage(content, photo.type)) return fail('One of the files is not a supported image.',400);
    attachments.push({filename:'saree-'+(attachments.length+1)+'.'+photo.type.split('/')[1],content,contentType:photo.type});
  }

  const {SMTP_HOST, SMTP_PORT='465', SMTP_USER, SMTP_PASS, BUSINESS_EMAIL} = process.env;
 
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !BUSINESS_EMAIL) return fail('Online enquiries are currently unavailable. Please call 95857 66663.',503);
  try {
    const transport = nodemailer.createTransport({
      host:SMTP_HOST, port:Number(SMTP_PORT), secure:SMTP_PORT==='465', requireTLS:SMTP_PORT!=='465',
      auth:{user:SMTP_USER,pass:SMTP_PASS}, connectionTimeout:8000, greetingTimeout:8000, socketTimeout:12000,
    });
    const result = await transport.sendMail({from:SMTP_USER,to:BUSINESS_EMAIL,subject:'New saree evaluation enquiry',text:'Name: '+name+'\nMobile: '+mobile+'\nPhotos: '+photos.length,attachments});
    if (!result.accepted.length) return fail('Email delivery failed. Please call 95857 66663.',502);
    return Response.json({sent:true});
  } catch {
    return fail('Email delivery failed. Please try again or call 95857 66663.',502);
  }
}


