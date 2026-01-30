import { LightningElement, api, wire} from 'lwc';
import { getFieldValue, getRecord } from "lightning/uiRecordApi";
import BOOK from "@salesforce/schema/Reviews__c.Book__r.Title__c";
import RATING from "@salesforce/schema/Reviews__c.Rating__c";
import REVIEW from "@salesforce/schema/Reviews__c.Review__c";
import NAME from "@salesforce/schema/Reviews__c.Name";
import UPVOTES from "@salesforce/schema/Reviews__c.Upvotes__c";

export default class ReviewDetails extends LightningElement {


    @api recordId; // This is property that willl dynamically changes based on the record displayed. see properties in the xml. 

    FIELDS = [BOOK, RATING, REVIEW, NAME, UPVOTES];
    //WIRE - The @wire decorator is used in Lightning Web Components (LWC) to wire a JavaScript property or function to a Salesforce data source. This allows the property or function to automatically react to changes in the data source.
    //The $RECORDID is a property that specifies the ID of the record to fetch. 
    //The $ PREFIX indicates that this value is a reactive property, meaning it is dynamically supplied by the component's JavaScript class.
    // $FIELDS - $FIELDS syntax indicates that this is also a reactive property. Whenever the value of FIELDS changes, the getRecord adapter will re-fetch the record with the updated fields.
    //{ recordId: "$recordId", fields: "$FIELDS" } Configuration Object:
    //This object contains the parameters needed by the getRecord adapter to fetch the record.
    @wire(getRecord, {recordId: "$recordId", fields: "$FIELDS"}) 
    //
    review;

    get book(){
        return getFieldValue(this.review.data, BOOK);
    }

    get rating(){
        return getFieldValue(this.review.data, RATING);
    }

    get reviewSummary(){
        return getFieldValue(this.review.data, REVIEW);
    }

    get name(){
        return getFieldValue(this.review.data, NAME);
    }

    get upvotes(){
        return getFieldValue(this.review.data, UPVOTES);
    }

    

}

//_______________WIRE__EXPLANATION_____________
// @wire: This is the decorator in LWC that connects the component to a wire adapter, which is responsible for fetching the data. In this case, it's connecting to the getRecord wire adapter.
// getRecord: This is the wire adapter function provided by the Lightning Data Service (LDS) that retrieves a single record based on the specified record ID.
// { recordId: "$recordId", fields: "$FIELDS"}: This is the configuration object passed to the getRecord wire adapter. It specifies the parameters for the record to retrieve.
// recordId: "$recordId": This specifies the record ID to fetch. $recordId is a special syntax in LWC that binds the recordId property of the component to this parameter. So, whenever the recordId property changes, the wire adapter automatically fetches the corresponding record.
// fields: "$FIELDS": This specifies the fields of the record to retrieve. Similarly, $FIELDS is a special syntax that binds the FIELDS property of the component to this parameter. This allows you to dynamically specify which fields of the record you want to fetch based on the FIELDS property of the component.

//_______________QUESTIONS___________
//1. Do I have create const variable for CreatedById, it does not let me.