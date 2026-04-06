import { Body, Container, Head, Heading, Html, Img, Section, Text } from '@react-email/components';
interface OTPTemplateEmailProps {
  code: string;
  title: string;
}

const logoUrl = 'https://nguyenvanlien-portfolio.vercel.app/_next/image?url=%2Fimages%2F3d-about-me.png&w=3840&q=75';

const baseUrl = process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : '';
// `${baseUrl}/static/plaid-logo.png`
export const OTPTemplateEmail = ({ code, title }: OTPTemplateEmailProps) => (
  <Html>
    <Head>
      <title>{title}</title>
    </Head>
    <Body style={main}>
      <Container style={container}>
        <Img src={logoUrl} width="212" height="88" alt="Plaid" style={logo} />
        <Text style={tertiary}>Mã xác thực của bạn</Text>
        <Text style={desc}>
          Xin chào, bạn vừa yêu cầu mã xác thực từ <strong> Ecommerce</strong>.
        </Text>
        <Heading style={secondary}>Hãy nhập mã OTP để xác minh tài khoản</Heading>
        <Section style={codeContainer}>
          <Text style={codeStyle}>{code}</Text>
        </Section>
        <Text style={paragraph}>
          Mã sẽ hết hạn sau <strong>5 phút</strong>.
        </Text>
        <Text style={security}>Không chia sẻ mã này với bất kỳ ai.</Text>
        <Text style={note}>Nếu bạn không yêu cầu, vui lòng bỏ qua email này.</Text>
      </Container>
      <Text style={footer}>Email này được gửi tự động. Vui lòng không trả lời tin nhắn này.</Text>
    </Body>
  </Html>
);

OTPTemplateEmail.PreviewProps = {
  code: '144833',
  title: 'Mã xác minh OTP',
} as OTPTemplateEmailProps;

export default OTPTemplateEmail;

const main = {
  backgroundColor: '#ffffff',
  fontFamily: 'HelveticaNeue,Helvetica,Arial,sans-serif',
};

const container = {
  backgroundColor: '#ffffff',
  border: '1px solid #eee',
  borderRadius: '5px',
  boxShadow: '0 5px 10px rgba(20,50,70,.2)',
  marginTop: '20px',
  maxWidth: '400px',
  margin: '0 auto',
  padding: '60px 0 60px',
};

const logo = {
  margin: '0 auto',
  objectFit: 'contain' as const,
};

const tertiary = {
  color: '#0a85ea',
  fontSize: '11px',
  fontWeight: 700,
  fontFamily: 'HelveticaNeue,Helvetica,Arial,sans-serif',
  height: '16px',
  letterSpacing: '0',
  lineHeight: '16px',
  margin: '16px 8px 8px 8px',
  textTransform: 'uppercase' as const,
  textAlign: 'center' as const,
};

const desc = {
  color: '#000',
  fontSize: '12px',
  fontWeight: 500,
  fontFamily: 'HelveticaNeue,Helvetica,Arial,sans-serif',
  height: '16px',
  letterSpacing: '0',
  lineHeight: '16px',
  margin: '8px 8px 16px 8px',
  textAlign: 'center' as const,
};

const secondary = {
  color: '#000',
  fontFamily: 'HelveticaNeue-Medium,Helvetica,Arial,sans-serif',
  fontSize: '20px',
  fontWeight: 500,
  lineHeight: '24px',
  marginBottom: '0',
  marginTop: '0',
  textAlign: 'center' as const,
};

const codeContainer = {
  background: 'rgba(0,0,0,.05)',
  borderRadius: '4px',
  margin: '16px auto 14px',
  verticalAlign: 'middle',
  width: '280px',
};

const codeStyle = {
  color: '#000',
  display: 'inline-block',
  fontFamily: 'HelveticaNeue-Bold',
  fontSize: '32px',
  fontWeight: 700,
  letterSpacing: '6px',
  lineHeight: '40px',
  paddingBottom: '8px',
  paddingTop: '8px',
  margin: '0 auto',
  width: '100%',
  textAlign: 'center' as const,
};

const paragraph = {
  color: '#444',
  fontSize: '15px',
  fontFamily: 'HelveticaNeue,Helvetica,Arial,sans-serif',
  letterSpacing: '0',
  lineHeight: '23px',
  padding: '0 40px',
  margin: '0',
  textAlign: 'center' as const,
};

const link = {
  color: '#444',
  textDecoration: 'underline',
};

const footer = {
  color: '#000',
  fontSize: '12px',
  fontWeight: 800,
  letterSpacing: '0',
  lineHeight: '23px',
  margin: '0',
  marginTop: '20px',
  fontFamily: 'HelveticaNeue,Helvetica,Arial,sans-serif',
  textAlign: 'center' as const,
  textTransform: 'uppercase' as const,
};

const security = {
  fontSize: '14px',
  color: '#373a41',
  verticalAlign: 'middle',
  textAlign: 'center' as const,
  background: '#f3f6fa',
  borderRadius: '8px',
  width: '100%',
  maxWidth: '300px',
  margin: '0 auto',
  marginTop: '10px',
  border: '1px solid lightgray',
};

const note = {
  marginTop: '30px',
  fontSize: '14px',
  color: '#373a40',
  lineHeight: '18px',
  textAlign: 'center' as const,
};
