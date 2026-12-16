CREATE UNIQUE INDEX "skills_profileId_lower_name_key"
ON "skills" ("profileId", LOWER("name"));