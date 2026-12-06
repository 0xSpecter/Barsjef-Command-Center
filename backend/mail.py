from settings import settings
from email.message import EmailMessage
import aiosmtplib


async def test_send():
    sender = settings.senders[settings.default_sender]

    msg = EmailMessage()
    msg["From"] = sender
    msg["To"] = sender
    msg["Subject"] = "API Test Mail"

    await aiosmtplib.send(
        msg,
        hostname=settings.smtp_host,
        port=settings.smtp_port,
        use_tls=True,
        username=settings.smtp_user,
        password=settings.smtp_pass.get_secret_value(),
    )
