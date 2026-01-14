import { Sequelize, DataTypes } from 'sequelize'

const sequelize = new Sequelize('test', 'root', '', {
  host: "127.0.0.1",
  dialect : 'mysql',
  operatorsAliases: false
});

const course = sequelize.define("courses", {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrementIdentity: true },
    name: { type: DataTypes.TEXT },
    hours: { type: DataTypes.INTEGER },
    is_active: { type: DataTypes.BOOLEAN, defaultValue: true }
})

async function createDbAndTables() {
    try {
        await sequelize.authenticate()
        await sequelize.sync()
    } catch (err) {
        console.log("errrrror", err);

    }
}

await createDbAndTables()

async function addCourse(id,name, hours, is_active = true){
   const result = await course.create({id:id,name:name,hours:hours,is_active:is_active})
   console.log(`Added course with id ${result.dataValues.id}`);
   

 }

async function getActiveCourses(){
    return await course.findAll({
        where:{
            is_active:true
        }
    })
}

await addCourse(1,"SQL Basics", 20, true)
await addCourse(2,"Python Intro", 30, true)
await addCourse(3,"Legacy System", 10, false)
const courses = await getActiveCourses()
console.log("Active courses")
for(let cours of courses){
    console.log(cours)
}




 