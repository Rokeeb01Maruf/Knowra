/*
  Warnings:

  - The values [basic] on the enum `proficiencyLevel` will be removed. If these variants are still used in the database, this will fail.
  - Added the required column `bio` to the `profile` table without a default value. This is not possible if the table is not empty.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "proficiencyLevel_new" AS ENUM ('beginner', 'intermediate', 'advance');
ALTER TABLE "languages" ALTER COLUMN "level" TYPE "proficiencyLevel_new" USING ("level"::text::"proficiencyLevel_new");
ALTER TABLE "skills" ALTER COLUMN "level" TYPE "proficiencyLevel_new" USING ("level"::text::"proficiencyLevel_new");
ALTER TYPE "proficiencyLevel" RENAME TO "proficiencyLevel_old";
ALTER TYPE "proficiencyLevel_new" RENAME TO "proficiencyLevel";
DROP TYPE "public"."proficiencyLevel_old";
COMMIT;

-- AlterTable
ALTER TABLE "profile" ADD COLUMN     "bio" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "projects" ALTER COLUMN "description" DROP NOT NULL;
