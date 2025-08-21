let data = [];
//----------------------------------CREATE--------------------------------------
function create(obj)
{

    return new Promise((res,rej)=>{

        //Argument validation
        if(arguments[1])
        {
            return rej("Please pass only one argument as an Object");
        }
        //Object validation
        if(typeof(obj) != "object")
        {
            return rej("Please pass an Object as an Argument.");
        }

        //name Validation
        if(typeof(obj.name) != "string")
        {
            return rej("Please pass name key with its value, value should be in string.");
        }

        //position validation
        if(typeof(obj.position) != "string")
        {
           return rej("Please pass position key with its value, value should be in string.");
        }

        //age validation
        if(!obj.age || !Number.isInteger(obj.age))
        {
            return rej("Please pass age key with its value, value should be in Number.");
        }

        //salary validation
        if(typeof(obj.salary) != "number")
        {
            return rej("Please pass salary key with its value, value should be in Number");
        }

        //id creation
        obj["id"] = data.length + 1;

        //data addition
        data.push(obj);
        return res("Data has been added Successfully.");

    });

}

//------------------------------------------UPDATE--------------------------------------------
function update(id,obj)
{

    return new Promise((res,rej)=>{

        //Argument validation
        if(arguments[2])
        {
            return rej("Please pass only 2 arguments, first will be id, Second will be Object.")
        }

        //id Validation
        if(!Number.isInteger(id) || id < 0)
        {
            return rej("Please pass proper id.");
        }
        if(!data[id - 1])
        {
            return rej("Requested id for update is not available.");
        }

        //object validation
        if(typeof(obj) != "object")
        {
            return rej("Please pass proper object");
        }

        upd = "";

        //name validation
        if(typeof(obj.name) == "string")
        {
            data[id - 1]["name"] = obj.name;
            upd = upd + "name" + " ";
            // rej("Please pass name key and its value, value should be in string.");
        }

        //position validation
        if(typeof(obj.position) == "string")
        {
            data[id - 1]["position"] = obj.position;
            upd = upd + "position" + " ";
            // rej("Please pass position key and its value, value should be in string.");
        }

        //age validation
        if(obj.age || Number.isInteger(obj.age))
        {
            data[id - 1]["age"] = obj.age;
            upd = upd + "age" + " ";
            // rej("Please pass age key and its value, value should be in Number.");
        }

        //salary validation
        if(typeof(salary) == "number")
        {
            data[id - 1]["salary"] = obj.salary;
            upd = upd + "salary" + " ";
            // rej("Please pass salary key and its value");
        }

        upd = upd + "is updated successfully of id " + id;
        updValid = "is updated successfully of id " + id;
        if(upd != updValid)
        {
            return res(upd);
        }
        upd = "Please pass something to update of id " + id;

        return rej(upd);



    });

}

//-----------------------------------------VIEW----------------------------------------
function view(id)
{

    return new Promise((res,rej)=>{

        //arguments validation
        if(arguments[1])
        {
            return rej("Please pass a single argument i.e. id.");
        }

        //id Validation
        if(!Number.isInteger(id) || id < 0)
        {
            return rej("Please pass a proper id");
        }
        if(!data[id - 1])
        {
            return rej("There is no data for requested id.");
        }

        let dat = data[id - 1];

        return res(dat);

    });

}

//-------------------------------------------DELETE----------------------------------------------
function delte(id)
{

    return new Promise((res,rej)=>{

        //Argument validation
        if(arguments[1])
        {
            return rej("Please pass only 1 argument as id.");
        }

        //id Validation
        if(id < 0 || !Number.isInteger(id)) 
        {
            return rej("Please pass a proper id.");
        }
        if(!data[id - 1])
        {
            return rej("No data is present to delete at requested id.");
        }

        //id Deletion
        delete data[id - 1];
        return res("id is deleted Successfully.");

    });

}

module.exports = {

    create : create,
    data : data,
    update : update,
    view : view,
    delte : delte

}