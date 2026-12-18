CREATE UNIQUE INDEX "languages_profileId_lower_name_key"
ON "languages" ("profile_id", LOWER("name"));