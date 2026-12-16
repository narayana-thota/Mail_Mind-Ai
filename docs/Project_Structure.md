1. what is mail mind
    -> it is an application where it can reads your gmails with you permission and make a to-do list 
    The To-do can be divided in to three types
    1. high
    2. low
    3. Medium

 2. How to build the Mail Mind
    1. Login
    ->first the user needs to login and allow the permissions to read emails and added it it to the calendar
    2. Validiting
    ->the backend system validated the gmail and and produce a refresh token 
    3. Updating
    ->for every 15 minutes it search for the new mails
    4. llm 
    ->if we any new gmail it is sended to the groq llm it decided what is the task is 
    category this taks and with deadline
    5. Database
    -> then the task is can be saved in the database with the priority and the deadline
    6. calendar remainder
    -> if the task priority is high then it creates the remainder with deadine
    ->then the user get the phone notification
    7. Dashboard
    ->here the user can see the to-do's with all priorities




