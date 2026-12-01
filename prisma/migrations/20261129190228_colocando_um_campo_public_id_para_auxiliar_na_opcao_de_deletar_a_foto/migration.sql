/*
  Warnings:

  - Added the required column `publicId` to the `FotoDiarioObraDB` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "FotoDiarioObraDB" ADD COLUMN     "publicId" TEXT NOT NULL;
