-- CreateTable
CREATE TABLE "fronts" (
    "nom" VARCHAR(64) NOT NULL,
    "version" VARCHAR(32) NOT NULL,
    "entree" VARCHAR(512) NOT NULL,
    "mis_a_jour_le" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "fronts_pkey" PRIMARY KEY ("nom")
);
