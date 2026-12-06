from pydantic import SecretStr
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    smtp_host: str = "smtp.gmail.com"
    smtp_port: int = 465
    smtp_user: str
    smtp_pass: SecretStr
    api_key: SecretStr

    senders: dict[str, str] = {
        "personal": "Sigurd <sigurdrt@samfundet.no>",
        "barsjef": "Sigurd <mg-barsjef@samfundet.no>",
        "web": "Sigurd <mg-web@samfundet.no>",
    }
    default_sender: str = "personal"

    model_config = SettingsConfigDict(env_file=".env")


settings = Settings()
