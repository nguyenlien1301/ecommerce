import { Injectable } from '@nestjs/common';
import { pretty, render } from '@react-email/render';
import OTPTemplateEmail from 'emails/otp-template';
import { Resend } from 'resend';
import envConfig from '../config';

@Injectable()
export class EmailService {
  private resend: Resend;
  constructor() {
    this.resend = new Resend(envConfig.RESEND_API_KEY);
  }
  async sendOTP(payload: { email: string; code: string }) {
    // const otpTemplate = fs.readFileSync(path.resolve('src/shared/email-templates/otp.html'), {
    //   encoding: 'utf-8',
    // });
    const subject = 'Mã xác minh OTP';
    const html = await pretty(await render(<OTPTemplateEmail code={payload.code} title={subject} />));
    return this.resend.emails.send({
      from: 'Ecommerce <no-reply@nguyenvanlien.io.vn>',
      to: [payload.email],
      subject,
      // react: <OTPTemplateEmail code={payload.code} title={subject}></OTPTemplateEmail>,
      // html: otpTemplate.replaceAll('{{subject}}', subject).replaceAll('{{code}}', payload.code),
      html,
    });
  }
}
