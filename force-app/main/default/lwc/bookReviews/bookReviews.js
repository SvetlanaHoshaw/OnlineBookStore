import { LightningElement, api, track } from 'lwc';
import getReviewsByBookId from '@salesforce/apex/ReviewController.getReviewsByBookId';
import numberOfReviews from '@salesforce/apex/ReviewController.numberOfReviews';

export default class BookReviews extends LightningElement {

//________________________@API____________________PROPERTIES__________________VARIABLES_______________*/    
//@api bookId  is a public property that can be set externally when the component is used in other components or in the Salesforce Lightning Experience. 
//bookId is declared as an @api property, allowing external entities (like parent components or Salesforce records) to pass a value to it.
//we declare a property bookId, but we can assign value to it in defferent lwc - in portal we will assign {!recordId}
//@api recordId , recordLimit - look at xml where we use it 
// in the portal, we will provide a value of bookId {!bookId}
// {!bookId} is a merge field which will be id of the  current record being displayed.Merge fields are placeholders that Salesforce replaces with actual values at runtime.   
//PROEPRTIES (bookId and recordLimit) are attributes of a class that can be accessed and modified. 
//VARIBLES Variables are used to store data that is local to the class and is not exposed outside the component unless explicitly designed to do so    

    @api bookId; // property - @api makes it accessable from outside of component, in the portal in our case. // This is property that willl dynamically changes based on the record displayed. see properties in the xml. 
    //DO NOT FORGET include api to import
    @api recordLimit = 25; // it is property too, this value can be changed
    reviews =[]; // variable, we will store here list of reviews related to the book by calling the backend()
    page = 1;
    maxNumberOfRecords = 0;
    @track isLoading = true; // Set initially to true to display spinner
    @track data;
    
    //________________________________________CONNECTED CALLBACK________________________________________*/
    //The connectedCallback method in a Lightning Web Component is a lifecycle hook that is called when the component is inserted into the DOM.  to perform initialization tasks. It is used for fetching data from a server or setting up event listeners.
    //basically we need to call our function from getReviewsByBookId from the backend(Apex class), so we can't just write method name, we need to use connectedCallBakc, async and wait
    //____________AWAIT___________________ASYNC________________________________________ */
    //The ASYNC keyword indicates that the function will be asynchronous and will use await to handle asynchronous operations, such as promises returned by API calls.
    async connectedCallback() {

        
        //AWAIT - when we call backend fucntion to get list of reviews related to current book(this function is from ReviewController Apex class, so it is a backend function) we need to wait so we need to add 'await'
        //created dat for sortingcurrentCreatedDate is null
        //we are on the first page, so action - null, 
        this.reviews = await getReviewsByBookId({bookId: this.bookId, currentCreatedDate: null, recordLimit: this.recordLimit, action: null});
       
        this.maxNumberOfRecords =  await numberOfReviews({bookId: this.bookId}); 

        this.isLoading = false;
 
    }
    //This getter function is responsible for determining whether the "previous" button should be disabled.
    //The condition this.page == 1 checks if the current page is the first page. If page is equal to 1, it means the component is currently displaying the first page of records.
    //If this.page is equal to 1, previousButtonDisabled will return true, indicating that the "previous" button should be disabled. Otherwise, it will return false.
        get previousButtonDisabled(){
            return this.page == 1;
        }
    //This getter function determines whether the "next" button should be disabled.
    //Similar to previousButtonDisabled, it returns a boolean value indicating whether the button should be disabled.
    //The condition this.page * this.recordLimit >= this.maxNumberOfRecords checks if the component has reached the end of the records.
    //this.page * this.recordLimit calculates the total number of records displayed on the current page. If this value is greater than or equal to this.maxNumberOfRecords, it means there are no more records to display.
    //If there are no more records to display (this.page * this.recordLimit >= this.maxNumberOfRecords evaluates to true), nextButtonDisabled will return true, indicating that the "next" button should be disabled. Otherwise, it will return false.c    
        get nextButtonDisabled(){
            return this.page * this.recordLimit >= this.maxNumberOfRecords;
        }

        
        get hasReviews(){
        //it returns FALSE or TRUE
        //?.: This is the optional chaining operator introduced in JavaScript ES2020. It allows you to access properties of an object without worrying if the object is null or undefined. If this.reviews is null or undefined, the expression evaluates to undefined without causing an error.
        //this.reviews?.length: This part checks if this.reviews exists and then accesses its length property. If this.reviews is null or undefined, the expression evaluates to undefined.
        //this.reviews?.length > 0: This part checks if the length of this.reviews is greater than 0. If this.reviews is null or undefined, or if it's an empty array, this expression evaluates to false. Otherwise, it evaluates to true if there are elements in the this.reviews array.
            return this.reviews?.length > 0;      
        }

        async handleNextPage(event){
            //here we are identifying the last record displayed on the current page. Since we do pagination based on Created Date.We have list reviews where we store all our  reocords in  reviews =[]; list  displayed on the current page, so the last record on the current page will be counted as below, where
            //we are taking the length of the review[] list and substructing 1 in order to get last element from the list
        
            let createdDate = this.reviews[this.reviews.length - 1].CreatedDate.toString();
            console.log(createdDate);
          try{
            //adding pages, so we will be proceed to the next page
            this.page++;
            this.reviews = await getReviewsByBookId({bookId: this.bookId, currentCreatedDate: createdDate, recordLimit: this.recordLimit, action: 'next'});

                   }
                   catch(e){
                    console.log(e);
                    console.log(e.message);
                }
             }
        async handlePreviousPage(event){
            let createdDate = this.reviews[0].CreatedDate.toString();
            try{
                this.page--;
                this.reviews = await getReviewsByBookId({bookId: this.bookId, currentCreatedDate: createdDate, recordLimit: this.recordLimit, action: 'previous'});
            }
            catch(e){
                console.log(e);
                
            }
    
        }     
        
}













// async connectedCallback() {
//     //********************************************* */
//     this.page = 1; // Initialize page to 1
//     //********************************************** */

   
//     handlePrevious() {
//         if (this.page > 1) {
//             this.page--;
//             this.fetchReviews();
//         }
//     }
    
//     handleNext() {
//         if (!this.nextButtonDisabled) {
//             this.page++;
//             this.fetchReviews();
//         }
//     }
    
//     async fetchReviews() {
//         this.isLoading = true;
//         this.reviews = await getReviewsByBookId({ bookId: this.bookId, currentCreatedDate: null, recordLimit: this.recordLimit, page: this.page });
//         this.isLoading = false;
//     }