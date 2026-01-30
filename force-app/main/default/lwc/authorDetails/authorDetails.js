import { LightningElement, api, wire } from 'lwc';
import { getFieldValue, getRecord } from 'lightning/uiRecordApi';
import AUTHORNAME from "@salesforce/schema/Author__c.Name";
import ABOUTTHEAUTHOR from "@salesforce/schema/Author__c.About_the_author__c";
import BOOK from "@salesforce/schema/Author__c.Book__c";
import PHOTO from "@salesforce/schema/Author__c.Photo__c";

export default class AuthorDetails extends LightningElement {
    @api recordId; 

    FIELDS = [AUTHORNAME, ABOUTTHEAUTHOR, BOOK, PHOTO];

    @wire(getRecord, {recordId: "$recordId", fields: "$FIELDS"}) author;

    get authorName(){
        return getFieldValue(this.author.data, AUTHORNAME);
    }

    get aboutAuthor(){
        return getFieldValue(this.author.data, ABOUTTHEAUTHOR);
    }

    get book(){
        return getFieldValue(this.author.data, BOOK);
    }

    get photo(){
        return getFieldValue(this.author.data, PHOTO);
        
    }
}


//1.Create component authorDetails the same as reviewDetails.This is a template of just one record of authorDetails - DONE
//2.Create component bookAuthors the same as bookReviews where all authors' details will be displayed relate to one book. Here, will be displayed info about all authors related to one book + next and previous button
//3.AuthorController class add method the same as for BookRevuew: here, we will add Apex methods in order to retrieve data form the backend to display it in our loc DONE-->