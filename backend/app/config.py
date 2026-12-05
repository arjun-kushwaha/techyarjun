from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """Settings are read from environment variables or backend/.env."""

    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    database_url: str = "postgresql+psycopg://vpsadmin:CHANGE_ME@127.0.0.1:5432/techyarjun"
    cors_origins: list[str] = ["http://localhost:5173"]


settings = Settings()
