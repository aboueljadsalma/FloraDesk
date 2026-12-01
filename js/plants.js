async function data(){
    try {
        const response = await fetch ('/plants.json');
        if(!response.ok){
            throw new Error(`http error data :${response.status}`)
        }
        const data = await response.json();
        console.log(data);
    } catch (error) {
        console.error('failed to fetch JSON: , error');
       
    }
}
data();


