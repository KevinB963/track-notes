import React from 'react';

//other ideas are put today's date and time it happened and at
//least one more date to record the last new changes.
//note: can be relegated to another component.

export function ReportForm() {
    const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) =>
        {event.preventDefault();
            //pass the form element directly to FormData
            const formData = new FormData(event.currentTarget);

            //extract and type assert the values using the input 'name'
            //attributes
            //notes: may be able to put it in an interface for ease of use
            //later.
            const names = formData.get('names') as string;
            const witness = formData.get('witness') as string;
            const incident = formData.get('incident') as string;
            //proof will be a link(pdf, Jpeg, url_link, etc.)
            //and will either be another component to put in the form
            //or something else to proof the incident happened.
            const proof = formData.get('proof') as string; 

            console.log({names, witness, incident});

            //optional: reset the form after submission.
            event.currentTarget.reset();
        };
        
        return(
            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="names">names</label>
                    <input
                    id="names"
                    name="names"
                    type="text"
                    defaultValue="enter participant's names"
                    required />
                </div>

                <div>
                    <label htmlFor="witness">witness' names</label>
                    <input
                    id="witness"
                    name="witness"
                    type="text"
                    defaultValue="enter witness' names"
                    />
                </div>

                <div>
                    <label htmlFor="incident">incident</label>
                    <input
                    id="incident"
                    name="incident"
                    type="text"
                    defaultValue="enter what happened in the incident."
                    required />
                </div>
                
                //several button types can be imported here as components
                //examples are submit, save, edit, etc.
                <button type="submit">Submit</button>
            </form>    
        );
}