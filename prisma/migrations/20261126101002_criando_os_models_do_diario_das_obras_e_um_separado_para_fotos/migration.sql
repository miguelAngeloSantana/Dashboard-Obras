-- CreateEnum
CREATE TYPE "TipoClimaObra" AS ENUM ('ENSOLARADO', 'NUBLADO', 'CHUVOSO', 'VENTOSO', 'TEMPESTADE', 'NEVOEIRO', 'OUTRO');

-- CreateTable
CREATE TABLE "DiarioObraDB" (
    "id" TEXT NOT NULL,
    "dataRegistro" TIMESTAMP(3) NOT NULL,
    "clima" "TipoClimaObra" NOT NULL,
    "climaDescricap" TEXT,
    "numeroFuncionario" INTEGER NOT NULL,
    "descricao" TEXT NOT NULL,
    "obraId" TEXT NOT NULL,

    CONSTRAINT "DiarioObraDB_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "FotoDiarioObraDB" (
    "id" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "nomeArquivo" TEXT,
    "diarioObraID" TEXT NOT NULL,

    CONSTRAINT "FotoDiarioObraDB_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "DiarioObraDB_obraId_dataRegistro_idx" ON "DiarioObraDB"("obraId", "dataRegistro");

-- CreateIndex
CREATE INDEX "FotoDiarioObraDB_diarioObraID_idx" ON "FotoDiarioObraDB"("diarioObraID");

-- AddForeignKey
ALTER TABLE "DiarioObraDB" ADD CONSTRAINT "DiarioObraDB_obraId_fkey" FOREIGN KEY ("obraId") REFERENCES "Obra"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "FotoDiarioObraDB" ADD CONSTRAINT "FotoDiarioObraDB_diarioObraID_fkey" FOREIGN KEY ("diarioObraID") REFERENCES "DiarioObraDB"("id") ON DELETE CASCADE ON UPDATE CASCADE;
