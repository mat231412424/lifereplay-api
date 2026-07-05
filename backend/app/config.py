from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    database_url: str = "postgresql://lifereplay:lifereplay@localhost:5432/lifereplay"
    redis_url: str = "redis://localhost:6379/0"
    s3_endpoint: str = "http://localhost:9000"
    s3_access_key: str = "minioadmin"
    s3_secret_key: str = "minioadmin"
    s3_bucket: str = "lifereplay"
    claude_api_key: str = ""
    supabase_url: str = ""
    supabase_anon_key: str = ""
    secret_key: str = "change-me-in-production"
    env: str = "development"
    log_level: str = "DEBUG"

    model_config = {"env_file": ".env", "env_file_encoding": "utf-8"}


settings = Settings()
