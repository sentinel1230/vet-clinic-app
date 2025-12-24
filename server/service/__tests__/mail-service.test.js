describe("MailService", () => {
  let mailService;
  let sendMailMock;

  beforeEach(() => {
    jest.resetModules();

    jest.mock("nodemailer", () => ({
      createTransport: jest.fn(),
    }));

    const nodemailer = require("nodemailer");

    sendMailMock = jest.fn().mockResolvedValue(true);

    nodemailer.createTransport.mockReturnValue({
      sendMail: sendMailMock,
    });

    process.env.SMTP_USER = "test@gmail.com";
    process.env.API_URL = "http://localhost:5000";

    mailService = require("../mail-service");
  });

  test("Должен отправить письмо активации", async () => {
    const to = "user@gmail.com";
    const link = "http://localhost:5000/api/user/activate/123";

    await mailService.sendActivationMail(to, link);

    expect(sendMailMock).toHaveBeenCalledTimes(1);
    expect(sendMailMock).toHaveBeenCalledWith({
      from: process.env.SMTP_USER,
      to,
      subject: "Активация аккаунта на " + process.env.API_URL,
      text: "",
      html: expect.stringContaining(link),
    });
  });
});
