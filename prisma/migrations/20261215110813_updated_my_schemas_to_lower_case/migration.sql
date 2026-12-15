/*
  Warnings:

  - You are about to drop the column `profileId` on the `languages` table. All the data in the column will be lost.
  - You are about to drop the column `coverUrl` on the `profile` table. All the data in the column will be lost.
  - You are about to drop the column `profileUrl` on the `profile` table. All the data in the column will be lost.
  - You are about to drop the column `userId` on the `profile` table. All the data in the column will be lost.
  - You are about to drop the column `imageUrl` on the `projects` table. All the data in the column will be lost.
  - You are about to drop the column `profileId` on the `projects` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[user_id]` on the table `profile` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `profile_id` to the `languages` table without a default value. This is not possible if the table is not empty.
  - Added the required column `user_id` to the `profile` table without a default value. This is not possible if the table is not empty.
  - Added the required column `image_url` to the `projects` table without a default value. This is not possible if the table is not empty.
  - Added the required column `profile_id` to the `projects` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "languages" DROP CONSTRAINT "languages_profileId_fkey";

-- DropForeignKey
ALTER TABLE "projects" DROP CONSTRAINT "projects_profileId_fkey";

-- DropIndex
DROP INDEX "profile_userId_key";

-- AlterTable
ALTER TABLE "languages" DROP COLUMN "profileId",
ADD COLUMN     "profile_id" UUID NOT NULL;

-- AlterTable
ALTER TABLE "profile" DROP COLUMN "coverUrl",
DROP COLUMN "profileUrl",
DROP COLUMN "userId",
ADD COLUMN     "cover_url" TEXT,
ADD COLUMN     "profile_url" TEXT,
ADD COLUMN     "user_id" UUID NOT NULL;

-- AlterTable
ALTER TABLE "projects" DROP COLUMN "imageUrl",
DROP COLUMN "profileId",
ADD COLUMN     "image_url" TEXT NOT NULL,
ADD COLUMN     "profile_id" UUID NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "profile_user_id_key" ON "profile"("user_id");

-- AddForeignKey
ALTER TABLE "projects" ADD CONSTRAINT "projects_profile_id_fkey" FOREIGN KEY ("profile_id") REFERENCES "profile"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "languages" ADD CONSTRAINT "languages_profile_id_fkey" FOREIGN KEY ("profile_id") REFERENCES "profile"("id") ON DELETE CASCADE ON UPDATE CASCADE;
