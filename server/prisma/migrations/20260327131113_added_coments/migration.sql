-- CreateTable
CREATE TABLE "Coments" (
    "id" SERIAL NOT NULL,
    "user" INTEGER NOT NULL,
    "course" INTEGER NOT NULL,
    "description" TEXT NOT NULL,

    CONSTRAINT "Coments_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Coments" ADD CONSTRAINT "Coments_course_fkey" FOREIGN KEY ("course") REFERENCES "Course"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Coments" ADD CONSTRAINT "Coments_user_fkey" FOREIGN KEY ("user") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
