-- CreateEnum
CREATE TYPE "Role" AS ENUM ('ADOPTER', 'SHELTER');

-- CreateEnum
CREATE TYPE "Species" AS ENUM ('DOG', 'CAT');

-- CreateEnum
CREATE TYPE "PetSize" AS ENUM ('SMALL', 'MEDIUM', 'LARGE');

-- CreateEnum
CREATE TYPE "PetStatus" AS ENUM ('AVAILABLE', 'IN_PROCESS', 'ADOPTED');

-- AlterTable
ALTER TABLE "users" ADD COLUMN     "role" "Role" NOT NULL DEFAULT 'ADOPTER';

-- CreateTable
CREATE TABLE "pets" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "species" "Species" NOT NULL,
    "age_months" INTEGER NOT NULL,
    "size" "PetSize" NOT NULL,
    "description" TEXT NOT NULL,
    "photo_url" TEXT,
    "status" "PetStatus" NOT NULL DEFAULT 'AVAILABLE',
    "shelter_id" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "pets_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "pets_species_size_status_idx" ON "pets"("species", "size", "status");

-- AddForeignKey
ALTER TABLE "pets" ADD CONSTRAINT "pets_shelter_id_fkey" FOREIGN KEY ("shelter_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
