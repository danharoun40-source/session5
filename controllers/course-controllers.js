const fs = require("fs");
let courses = JSON.parse(fs.readFileSync("./project/data.json","utf-8"));

const getAllCourses =(req,res)=>{
    res.status(200).json({
        status: "sucsess",
        count: courses.length,
        data:{
            courses
        }
    })
};

const createCourses = (req,res)=>{
    const id = courses[courses.length -1].id+1;

    const course ={id, ...req.body};
    courses.push(course);

    fs.writeFile("./project/data.json",JSON.stringify(courses,null,2),
(err)=>{
    if(err){
       return  res.status(500).json({message: "error adding courses"});
    }
    res.status(201).json({
        status: "sucsses",
        message: "course added",
        data:{course},
    });
});

};

const getById = (req,res)=>{
    const courseId = +req.params.id;
    const course = courses.find((course)=> course.id === courseId);
    if(!course){
        return res.status(400).json({
            status: "error",
            message: "course not found"
        });
    }

    res.status(200).json({
        status:"sucsses",
        data:{course},
    });

};

const updateCourses = (req,res)=>{
    const courseId = +req.params.id;
    const course = courses.find((course)=> course.id === courseId);
    const index = courses.findIndex((course)=> course.id === courseId);
    if(!course){
        return res.status(404).json({
            status: "error",
            message: "course not found"
        });
    }

    const updatedCourses= Object.assign(course, req.body);
    courses[index] = updatedCourse;
    fs.writeFile("./project/data.json",JSON.stringify(courses,null,2),
(err)=>{
    if(err){
       return  res.status(500).json({message: "Server error"});
    }

    res.status(200).json({
        status:"sucsses",
        message: "courses updated",
        data:{course: updatedCourse},
    });

});
};

const deleteCourses = (req,res)=>{
    const courseId = +req.params.id;
    const course = courses.find((course)=> course.id === courseId);
    const index = courses.findIndex((course)=> course.id === courseId);
    if(index === -1){
        return res.status(404).json({
            status: "error",
            message: "course not found"
        });
    }

    courses.splice(index, 1);
    fs.writeFile("./project/data.json",JSON.stringify(courses,null,2),
     (err)=>{
    if(err){
       return  res.status(500).json({message: "Server error"});
    }

    res.status(200).json({
        status:"sucsses",
        message: "courses deleted",
        data:{course: courses[index]},
    });

});
};

module.exports = {
    getAllCourses,
    getById,
    createCourses,
    updateCourses,
    deleteCourses,
};