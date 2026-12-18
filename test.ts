import prisma from "./config/prisma.js";

const data :string[] = [
    "Technology",
  "Data Science",
  "Artificial Intelligence",
  "Cybersecurity",
  "Design",
  "Business",
  "Entrepreneurship",
  "Finance",
  "Accounting",
  "Marketing",
  "Education",
  "Engineering",
  "Healthcare",
  "Photography",
  "Videography",
  "Music",
  "Writing",
  "Poetry",
  "Journalism",
  "Languages",
  "Research",
  "Agriculture",
  "Fashion",
  "Architecture",
  "Real Estate",
  "Logistics",
  "Sports",
  "Public Speaking",
  "Law",
  "Culinary Arts"
]

async function main(){
    await prisma.categories.createMany({
        data : data.map((name)=>({ name })),
        skipDuplicates :true
    })
}

main()
.catch(error=>console.log(error))
.finally(()=>prisma.$disconnect());