let draggableHabit=null;
let selectedHabit=null;
const type_container=document.querySelector(".type-container")
const input_container=document.querySelector(".input-container");
const units_container=document.querySelector(".units-container");
const target_container=document.querySelector(".target-container");
let habits=JSON.parse(localStorage.getItem('habits')) || []
const todo=document.querySelector(".todoTasks")
const progress=document.querySelector(".progressTasks")
const done=document.querySelector(".doneTasks")
todo.dataset.pos="todo"
progress.dataset.pos="progress"
done.dataset.pos="done"
const habit_name_container=document.getElementById("habit-name")
const habit_name=document.createElement("p")
habit_name_container.appendChild(habit_name)
habit_name_container.className="habit_name"
const question_asked_container=document.createElement("div")
const question_asked=document.createElement("p")
question_asked_container.className="question_asked"
question_asked_container.appendChild(question_asked)
const progress_input_container=document.createElement("div")
const progress_input=document.createElement("input")
const submit=document.createElement("button")
progress_input_container.appendChild(progress_input)
progress_input_container.appendChild(submit)
progress_input_container.className="progress_input_container"

const yesorno_container=document.createElement("div")
yesorno_container.className='yesorno_container'
const yes_button=document.createElement("button")
const no_button=document.createElement("button")
yes_button.innerHTML='Yes'
no_button.innerHTML="no"

yesorno_container.appendChild(yes_button)
yesorno_container.appendChild(no_button)

const tasks=document.querySelector(".tasks")
const goals_progress_bar=document.getElementById("goals_progress_bar")
const goals_progress_percentage=document.getElementById("goals_percentage")
const right = document.querySelector(".right");

right.addEventListener("dragstart", function(e) {
    if (!e.target.classList.contains("current_habit_container")) return;
    draggableHabit = e.target;
});

[todo, progress, done].forEach(column => {

    column.addEventListener("dragover", function(e) {
        e.preventDefault();
    });

    column.addEventListener("drop", function(e) {
        e.preventDefault();

        if (!draggableHabit) return;
        
        column.appendChild(draggableHabit);
        draggableHabit.pos=e.target.dataset.pos;
        console.log("location",e.target.dataset.pos)
        console.log("previous",draggableHabit.pos)
        const habits_name_id=draggableHabit.id
        const habits_name=habits_name_id.replace("_habit_container","");
        
        console.log(habits_name,"name")
        for(let i=0;i<habits.length;i++){
            if(habits_name === habits[i].name){
                habits[i].pos=e.target.dataset.pos;
                console.log(habits[i].pos,"changed");
                localStorage.setItem("habits",JSON.stringify(habits));
            }
        }
        console.log("now",draggableHabit.pos)
        draggableHabit = null;
    });

});



let total_todays_goals=habits.length || 0;
let completed_todays_goals=0;
let goals_progress_percentage_number=0;
for(let i=0;i<habits.length;i++){
    const habits_progress_container=document.querySelector(".habits_progress_container")
    
    const habits_left_progress_container=document.createElement("div")
    habits_left_progress_container.className="habits_left_progress_container"
    habits_left_progress_container.id=`${habits[i].name}_left_progress_container`
    const habits_name_container=document.createElement("div")
    const habits_name=document.createElement("p")
    habits_name.id="habits_name"
    habits_name_container.appendChild(habits_name)
    const habits_progress_info_container=document.createElement("div")
    habits_progress_info_container.className="habits_progress_info_container"
    const habits_progress_percentage=document.createElement("p")
    habits_progress_percentage.id="habits_progress_percentage"
    const habits_progress_number=document.createElement("p")
    habits_progress_number.id="habits_progress_number"
    const habits_progress_bar_container=document.createElement("div")
    habits_progress_bar_container.className="habits_progress_bar_container"
    const habits_progress_bar=document.createElement("div")
    habits_progress_bar.className="habits_progress_bar"
    habits_progress_bar_container.appendChild(habits_progress_bar)
    habits_progress_info_container.appendChild(habits_progress_percentage)
    if(habits[i].type==="measurable"){
            habits_progress_info_container.appendChild(habits_progress_number)
    }
    habits_left_progress_container.appendChild(habits_name_container)
    habits_left_progress_container.appendChild(habits_progress_info_container)
    habits_left_progress_container.appendChild(habits_progress_bar_container)
    if(habits[i].type==="measurable"){
            habits_progress_number.id=`${habits[i].name}_progress_number`
            habits_progress_bar.id=`${habits[i].name}_progress_bar`
            habits_progress_percentage.id=`${habits[i].name}_progress_percentage`
    }
    else{
        habits_progress_bar.id=`${habits[i].name}_progress_bar`
        habits_progress_percentage.id=`${habits[i].name}_progress_percentage` 
    }
    console.log(habits[i].progress,"progress")
    if(habits[i].progress>=100)
    {   
                console.log(habits[i].name,"100")
                completed_todays_goals++;
                habits_progress_bar.style.width="25.5vh"
    }
    else if(habits[i].progress<100){
        if(habits[i].type==="measurable"){
                    let habits_progress_bar_width=((habits[i].progress)/100) * 25.5
                    habits_progress_bar.style.width=`${habits_progress_bar_width}vh`
        }
        else if(habits[i].type==="boolean"){
                habits_progress_bar.style.width="0vh"
        }
    }
    console.log(total_todays_goals);
    if(habits[i].type=="measurable"){
            
            habits_progress_number.innerHTML=`${habits[i].answer}`+"/"+`${habits[i].target}`

    }
    const goals_numbers=document.getElementById("goals_numbers");
    goals_numbers.innerHTML=`${completed_todays_goals}`+"/"+`${total_todays_goals}`
    console.log(habits[i].progress,habits[i].name)
    habits_progress_percentage.innerHTML=`${habits[i].progress}`+" % completed"
    habits_progress_bar.style.backgroundColor="green"
    habits_progress_bar.style.color="green"
    habits_name.innerHTML=`${habits[i].name}`
    tasks.appendChild(habits_left_progress_container)
}
if(habits.length!=0)
{
goals_progress_percentage_number=Math.ceil((completed_todays_goals/total_todays_goals)*100)
goals_progress_percentage.innerHTML=`${goals_progress_percentage_number}`+ "% Completed"
if(goals_progress_percentage_number==100){
    console.log("hi")
    goals_progress_bar.style.width="33vh";
}
let goals_progress_bar_width=(goals_progress_percentage_number/100)*33
console.log(goals_progress_bar_width)
goals_progress_bar.style.width=`${goals_progress_bar_width}vh`
goals_progress_bar.style.height="4.1vh"
goals_progress_bar.style.backgroundColor="green"

}


let type="";

//Get details
function getDetails(named){
    for(let i=0;i<habits.length;i++){
        if(habits[i].name===named){
            return habits[i].question
        }
    }
}
//Setting the text color 
function getContrastColor(hexColor) {

  let hex = hexColor.replace('#', '');
  
  // Parse RGB
  let r = parseInt(hex.substring(0, 2), 16) / 255;
  let g = parseInt(hex.substring(2, 4), 16) / 255;
  let b = parseInt(hex.substring(4, 6), 16) / 255;

  // Gamma correction
  r = r <= 0.03928 ? r / 12.92 : Math.pow((r + 0.055) / 1.055, 2.4);
  g = g <= 0.03928 ? g / 12.92 : Math.pow((g + 0.055) / 1.055, 2.4);
  b = b <= 0.03928 ? b / 12.92 : Math.pow((b + 0.055) / 1.055, 2.4);

  // Calculate luminance
  let luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;

  // Return black for light backgrounds, white for dark
  return luminance > 0.179 ? '#000000' : '#FFFFFF';
}   

console.log(habits)
if(habits.length>0){
    for(let i=0;i<habits.length;i++){
            const current_habit_container=document.createElement("div")
            current_habit_container.className="current_habit_container dragbox"
            current_habit_container.id=`${habits[i].name}_habit_container`
            const current_habit=document.createElement("button")
            current_habit.innerHTML=`${habits[i].name}`
            current_habit_container.draggable=true;
            current_habit.style.backgroundColor=`${habits[i].color}`
            current_habit.style.color=`${getContrastColor(habits[i].color)}`
            current_habit.className=`${habits[i].type}`
            current_habit.type=`${habits[i].type}`
            current_habit.pos=`${habits[i].pos}`
            current_habit.className=`Habits`

            const del=document.createElement("img")
            del.src="./Pi7_bin.png"
            del.className="delete"
            del.id=`${habits[i].name}_delete`

            current_habit_container.appendChild(current_habit)
            current_habit_container.appendChild(del)

            if(current_habit.pos==="todo")
            {
                todo.appendChild(current_habit_container)
            }
            else if(current_habit.pos==="progress")
            {
                progress.appendChild(current_habit_container)

            }
            else if(current_habit.pos==="done"){
                done.appendChild(current_habit_container)
            }
            else{
                todo.appendChild(current_habit_container)
            }
        }
}

//Taking the type of the habit (create button)
document.getElementById("create").addEventListener('click',()=>{
    type_container.style.display="";
    habit_name_container.style.display="none";
    question_asked_container.style.display="none";
    yesorno_container.style.display="none";
    progress_input_container.style.display="none";
    document.querySelector(".types").style.display="";
    
})

//Close button for types 
document.getElementById("close").addEventListener('click',
    ()=>{
        type="";
        type_container.style.display="none";
    }
)
document.getElementById('close-thing').addEventListener('click',
    ()=>{
        type="";
        input_container.style.display="none";
        type_container.style.display="none";
    }
)
//Back button
document.getElementById('back').addEventListener("click",
    ()=>{
        type="";
        input_container.style.display="none";
        type_container.style.display="";  
    }
)
//Measurable Habit
document.getElementById("measurable").addEventListener("click",
    ()=>{
        type="measurable"
        type_container.style.display="none";
        target_container.style.display="";
        units_container.style.display="";
        input_container.style.display='';
    }
)

//Boolean 
document.getElementById("boolean").addEventListener("click",
    ()=>{
        type="boolean"
        units_container.style.display="none";
        target_container.style.display="none";
        input_container.style.display="";
    }
)

//creation submit
//Submit button for habits 
document.querySelector(".submit-container").addEventListener("click",
    ()=>{
            //creating the left side habits container
            const habits_progress_container=document.querySelector(".habits_progress_container")

            const habits_left_progress_container=document.createElement("div")
            habits_left_progress_container.className="habits_left_progress_container"

            const habits_name_container=document.createElement("div")
            const habits_name=document.createElement("p")
            habits_name.id="habits_name"
            habits_name_container.appendChild(habits_name)
            const habits_progress_info_container=document.createElement("div")
            habits_progress_info_container.className="habits_progress_info_container"
            const habits_progress_percentage=document.createElement("p")
            habits_progress_percentage.id="habits_progress_percentage"
            const habits_progress_number=document.createElement("p")
            habits_progress_number.id="habits_progress_number"
            const habits_progress_bar_container=document.createElement("div")
            habits_progress_bar_container.className="habits_progress_bar_container"
            const habits_progress_bar=document.createElement("div")
            habits_progress_bar.className="habits_progress_bar"
            habits_progress_bar_container.appendChild(habits_progress_bar)
            habits_progress_info_container.appendChild(habits_progress_percentage)
            if(type==="measurable"){
                    habits_progress_info_container.appendChild(habits_progress_number)

            }
            habits_left_progress_container.appendChild(habits_name_container)
            habits_left_progress_container.appendChild(habits_progress_info_container)
            habits_left_progress_container.appendChild(habits_progress_bar_container)

            const name=document.getElementById("name")
            const question=document.getElementById("question")
            const color=document.getElementById("color")
            progress_input_container.style.display="none";
            yesorno_container.style.display="none";
            for(let i=0;i<habits.length;i++){
                    if(name.value===habits[i].name){
                        alert("Name already exists...No Duplicates..!!")
                        name.value="";
                        if(type==="measurable")
                        {
                            target.value="";
                            units.value="";
                        }
                        question.value="";

                        return;
                    }
            }
            
            if(type==="measurable")
            {
                const target=document.getElementById("target")
                const units=document.getElementById("units")

                if(name.value === "" || question.value === "" || target.value === "" || units.value === ""){
                    console.log('hello')
                    alert("require to fil all the details")
                    return;
                }
                if(!Number(target.value)){
                    alert("It should be a number");
                    name.value="";
                    question.value="";
                    target.value="";
                    units.value="";
                    return;
                }
            
            console.log(name.value,question.value,target.value,units.value)
            let obj={
                progress:0,
                answer:0,
                pos:"todo",
                type:"measurable",
                name:name.value,
                color:color.value,
                question:question.value,
                target:target.value,
                units:units.value
            }
            habits.push(obj)
            localStorage.setItem('habits',JSON.stringify(habits))
            console.log(obj)
            habits_progress_number.innerHTML="0/"+`${obj.target}`
            
            //Resettting 
            name.value="";
            question.value="";
            target.value="";
            units.value="";
            
            //Adding unique IDs 
            habits_progress_number.id=`${obj.name}_progress`
            habits_progress_bar.id=`${obj.name}_progress_bar`
            habits_progress_percentage.id=`${obj.name}_progress_percentage`


            }
        else if(type ==="boolean"){
            if(name.value === "" || question.value === ""){
                console.log("hello")
                alert("require to fil all the details")
                return;
            }
            let obj={
                progress:0,
                pos:"todo",
                type:"boolean",
                name:name.value,
                question:question.value,
                color:color.value
            }
            habits.push(obj)
            localStorage.setItem('habits',JSON.stringify(habits))
            
            //adding unique IDs 
            habits_progress_bar.id=`${obj.name}_progress_bar`
            habits_progress_percentage.id=`${obj.name}_progress_percentage` 
            
            console.log(name.value,question.value);
            console.log(habits)
        }
            const current_habit_container=document.createElement("div")
            current_habit_container.className="current_habit_container dragbox"
            current_habit_container.id=`${habits[habits.length-1].name}_habit_container`
            const current_habit=document.createElement("button")
            current_habit_container.draggable=true;
            current_habit.innerHTML=`${habits[habits.length-1].name}`
            current_habit.style.backgroundColor=`${habits[habits.length-1].color}`
            current_habit.style.color=`${getContrastColor(habits[habits.length-1].color)}`
            console.log(habits[habits.length-1].type)
            current_habit.dataset.type=`${habits[habits.length-1].type}`
            current_habit.className=`Habits`
            current_habit_container.dataset.pos="todo"
            habits_left_progress_container.id=`${habits[habits.length-1].name}_left_progress_container`

            //Delete button 
            const del=document.createElement("img")
            del.src="./Pi7_bin.png"
            del.className="delete"
            del.id=`${habits[habits.length-1].name}_delete`

            current_habit_container.appendChild(current_habit)
            current_habit_container.appendChild(del)
            todo.appendChild(current_habit_container)
            //updating the total goals count every time a habit is created
            total_todays_goals+=1;
            goals_numbers.innerHTML=`${completed_todays_goals}`+"/"+`${total_todays_goals}`

            //default information for the left side 
            habits_name.innerHTML=`${habits[habits.length-1].name}`
            habits_progress_percentage.innerHTML="0% Completed"
            
        goals_progress_percentage_number=Math.ceil((completed_todays_goals/total_todays_goals)*100)
        goals_progress_percentage.innerHTML=`${goals_progress_percentage_number}`+ "% Completed"
        if(goals_progress_percentage_number==100){
            console.log("hi")
            goals_progress_bar.style.width="33vh";
        }
        let goals_progress_bar_width=(goals_progress_percentage_number/100)*33
        console.log(goals_progress_bar_width)
        goals_progress_bar.style.width=`${goals_progress_bar_width}vh`
        goals_progress_bar.style.height="4.1vh"
        goals_progress_bar.style.backgroundColor="green"

        tasks.appendChild(habits_left_progress_container)
        input_container.style.display="none";
        type_container.style.display="none";

    }
)

//Habit updates 

right.addEventListener('click',
        (e)=>{
             if(e.target.classList.contains("delete")){
                if(confirm("Are you sure you want to delete?")){
                    //deleting the container 
                    const habits_id=e.target.id
                    console.log(habits_id)
                    const habits_name=habits_id.replace("_delete","");
                    console.log(habits_name)
                    const habits_del_item=habits_name+"_habit_container"
                    console.log(habits_del_item)
                    const del_habit=document.getElementById(`${habits_del_item}`)
                    console.log(del_habit)
                    const habits_left_del_item=habits_name+"_left_progress_container"
                    const del_left_habit=document.getElementById(`${habits_left_del_item}`)
                    console.log(del_left_habit)

                    //deleting 
                    del_habit.remove()
                    del_left_habit.remove()

                    for(let i=0;i<habits.length;i++){
                        if(habits_name===habits[i].name){
                            if(habits[i].progress>=100) completed_todays_goals-=1;
                            console.log(habits)
                            habits.splice(i,1)
                            console.log(habits)
                            localStorage.setItem('habits',JSON.stringify(habits));
                        }
                    }
                    total_todays_goals-=1

                    if(total_todays_goals>0){
                        goals_numbers.innerHTML=`${completed_todays_goals}`+"/"+`${total_todays_goals}`
                        goals_progress_percentage_number=Math.ceil((completed_todays_goals/total_todays_goals)*100)
                        goals_progress_percentage.innerHTML=`${goals_progress_percentage_number}`+ "% Completed"
                        if(goals_progress_percentage_number==100){
                            console.log("hi")
                            goals_progress_bar.style.width="33vh";
                        }
                        let goals_progress_bar_width=(goals_progress_percentage_number/100)*33
                        console.log(goals_progress_bar_width)
                        goals_progress_bar.style.width=`${goals_progress_bar_width}vh`
                    }
                    else{
                        goals_numbers.innerHTML="0/0"
                        goals_progress_percentage.innerHTML="0% Completed"
                        goals_progress_bar.style.width="0vh"

                    }
                        goals_progress_bar.style.height="4.1vh"
                        goals_progress_bar.style.backgroundColor="green"
                    
                }
            }
            if(!e.target.classList.contains("Habits")) return;
            selectedHabit=e.target;
           
            console.log(selectedHabit, "here");
            
            console.log(e.target.id,"1")
            console.log(e.target.innerHTML,"name")
            const habit_named=`${e.target.innerHTML}`
            const type=e.target.dataset.type
            
            //revealing the container
            type_container.style.display="";
            habit_name_container.style.display="";
            question_asked_container.style.display="";
            document.querySelector(".types").style.display="none";

            //Habit name
            console.log("hi")
            habit_name.innerHTML=`${e.target.innerHTML}`
            console.log(e.target.innerHTML)
            habit_name.id=`${e.target.innerHTML}`
            
            //Question 
            question_asked.innerHTML=`${getDetails(`${e.target.innerHTML}`)}`
            type_container.appendChild(question_asked_container)
            console.log(e.target.type,"type")
            console.log(e.target.dataset.type,"type")
            console.log(e.target)
            
            let typed=""
            for(let i=0;i<habits.length;i++){
                if(habits[i].name===habit_named){
                    typed=habits[i].type;
                }
            }
            
            if(typed==="measurable"){
                yesorno_container.style.display="none";
                progress_input_container.style.display="";
                type_container.appendChild(progress_input_container)
                
                
            }
            else if(typed==="boolean"){
                progress_input_container.style.display="none";
                yesorno_container.style.display="";
                type_container.appendChild(yesorno_container)
                }
        
        }
    )

yes_button.addEventListener('click',()=>{
                    const current_habits=selectedHabit.innerHTML
                    const habits_progress_bar=document.getElementById(`${current_habits}_progress_bar`)
                    const habits_progress_percentage=document.getElementById(`${current_habits}_progress_percentage`)
                    const habits_container=document.getElementById(`${current_habits}_habit_container`)
                    for(let i=0;i<habits.length;i++){
                        if(habits[i].name===`${selectedHabit.innerHTML}`){
                            habits[i].progress=100;
                            habits_progress_bar.style.width="25.5vh"
                            habits_progress_percentage.innerHTML="100% completed"
                            habits_progress_bar.style.backgroundColor="green"
                            done.appendChild(habits_container)
                            habits[i].pos="done"
                            localStorage.setItem('habits',JSON.stringify(habits))
                            completed_todays_goals++;
                        }
                    }
                    goals_numbers.innerHTML=`${completed_todays_goals}/${total_todays_goals}`
                    goals_progress_percentage_number=Math.ceil((completed_todays_goals/total_todays_goals)*100)
                    goals_progress_percentage.innerHTML=`${goals_progress_percentage_number}`+ "% Completed"
                    if(goals_progress_percentage_number==100){
                        console.log("hi")
                        goals_progress_bar.style.width="33vh";
                    }
                    let goals_progress_bar_width=(goals_progress_percentage_number/100)*33
                    console.log(goals_progress_bar_width)
                    goals_progress_bar.style.width=`${goals_progress_bar_width}vh`
                    goals_progress_bar.style.height="4.1vh"
                    goals_progress_bar.style.backgroundColor="green"

                    yesorno_container.style.display="none";
                    type_container.style.display='none';
 
                })
no_button.addEventListener('click',()=>{
                    const current_habits=selectedHabit.innerHTML
                    const habits_progress_bar=document.getElementById(`${current_habits}_progress_bar`)
                    const habits_progress_percentage=document.getElementById(`${current_habits}_progress_percentage`)
                    for(let i=0;i<habits.length;i++){
                        if(habits[i].name===`${selectedHabit.innerHTML}`){
                            habits_progress_bar.style.width="0vh"
                            habits_progress_percentage.innerHTML=`${habits[i].progress}`+" % completed"
                            localStorage.setItem('habits',JSON.stringify(habits))

                        }
                    }
                    goals_progress_percentage_number=Math.ceil((completed_todays_goals/total_todays_goals)*100)
                    goals_progress_percentage.innerHTML=`${goals_progress_percentage_number}`+ "% Completed"
                    if(goals_progress_percentage_number==100){
                        console.log("hi")
                        goals_progress_bar.style.width="33vh";
                    }
                    let goals_progress_bar_width=(goals_progress_percentage_number/100)*33
                    console.log(goals_progress_bar_width)
                    goals_progress_bar.style.width=`${goals_progress_bar_width}vh`
                    goals_progress_bar.style.height="4.1vh"
                    goals_progress_bar.style.backgroundColor="green"

                    yesorno_container.style.display="none";
                    type_container.style.display='none';

                })

submit.innerHTML="submit"
submit.addEventListener("click",()=>{
            const current_habits=selectedHabit.innerHTML
            const habits_progress_bar=document.getElementById(`${current_habits}_progress_bar`)
            const habits_progress_percentage=document.getElementById(`${current_habits}_progress_percentage`)
            const habits_progress_number=document.getElementById(`${current_habits}_progress`)
            const habits_container=document.getElementById(`${current_habits}_habit_container`)
            if(progress_input.value.trim()==="" || !Number.isFinite(Number(progress_input.value))){
                        progress_input.value="";
                        alert("only numeric input");
                        return;
                    } 
                    for(let i=0;i<habits.length;i++){
                        if(habits[i].name===selectedHabit.innerHTML){
                            habits[i].answer=progress_input.value
                            console.log(progress_input.value,habits[i].target)
                            habits[i].progress=Math.ceil((Number(progress_input.value)/Number(habits[i].target))*100)
                            if(habits[i].progress>=100){
                                completed_todays_goals++;
                                habits_progress_bar.style.width="25.5vh"
                                done.appendChild(habits_container)
                                habits[i].pos="done"
                            }
                            else{
                                let habits_progress_bar_width=((habits[i].progress)/100) * 25.5
                                habits_progress_bar.style.width=`${habits_progress_bar_width}vh`
                                progress.appendChild(habits_container)
                                habits[i].pos="progress"
                            }
                            habits_progress_percentage.innerHTML=`${habits[i].progress}`+" % completed"
                            habits_progress_number.innerHTML=`${habits[i].answer}`+"/"+`${habits[i].target}`
                            habits_progress_bar.style.backgroundColor="green"
                            console.log(habits[i].answer,"answer")
                            localStorage.setItem('habits',JSON.stringify(habits))

                        }
                    }
            goals_numbers.innerHTML=`${completed_todays_goals}/${total_todays_goals}`
            goals_progress_percentage_number=Math.ceil((completed_todays_goals/total_todays_goals)*100)
            goals_progress_percentage.innerHTML=`${goals_progress_percentage_number}`+ "% Completed"
            if(goals_progress_percentage_number==100){
                console.log("hi")
                goals_progress_bar.style.width="33vh";
            }
            let goals_progress_bar_width=(goals_progress_percentage_number/100)*33
            console.log(goals_progress_bar_width)
            goals_progress_bar.style.width=`${goals_progress_bar_width}vh`
            goals_progress_bar.style.height="4.1vh"
            goals_progress_bar.style.backgroundColor="green"

            progress_input.value=" ";
            progress_input_container.style.display="none";
            type_container.style.display="none"

})