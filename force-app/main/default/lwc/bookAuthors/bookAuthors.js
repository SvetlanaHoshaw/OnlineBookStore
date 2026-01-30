import { LightningElement, api,track } from 'lwc';
import getAuthorsByBookId from '@salesforce/apex/AuthorController.getAuthorsByBookId';
import numberOfAuthors from '@salesforce/apex/AuthorController.numberOfAuthors';

export default class BookAuthors extends LightningElement {

    @api bookId;
    @api recordLimit = 25;
    authors = [];
    page = 1;
    maxNumberOfRecords = 0;
    @track isLoading = true; // Set initially to true to display spinner
    @track data;

    async connectedCallback(){
        this.authors = await getAuthorsByBookId({bookId: this.bookId, currentCreatedDate: null, recordLimit: this.recordLimit, action: null});
       
        this.maxNumberOfRecords =  await numberOfAuthors({bookId: this.bookId}); 

        this.isLoading = false;
    }

    get previousButtonDisabled(){
        return this.page == 1;
    }

    get nextButtonDisabled(){
        return this.page * this.recordLimit >= this.maxNumberOfRecords;
    }

    get hasAuthors(){
        return this.authors?.length > 0;
    }

    async handleNextPage(event){

        let createdDate = this.authors[this.authors.length - 1].CreatedDate.toString();
        console.log(createdDate);
      try{
        this.page++;
        this.authors = await getAuthorsByBookId({bookId: this.bookId, currentCreatedDate: createdDate, recordLimit: this.recordLimit, action: 'next'});

               }
               catch(e){
                console.log(e);
                console.log(e.message);
            }
         }
     async handlePreviousPage(event){
        let createdDate = this.authors[0].CreatedDate.toString();
        try{
            this.page--;
            this.authors = await getAuthorsByBookId({bookId: this.bookId, currentCreatedDate: createdDate, recordLimit: this.recordLimit, action: 'previous'});
        }
        catch(e){
            console.log(e);
        }

         }






}





//1.Create component authorDetails the same as reviewDetails.This is a template of just one record of authorDetails - DONE
//2.Create component bookAuthors the same as bookReviews where all authors' details will be displayed relate to one book. Here, will be displayed info about all authors related to one book + next and previous button
//3.AuthorController class add method the same as for BookRevuew: here, we will add Apex methods in order to retrieve data form the backend to display it in our loc DONE-->