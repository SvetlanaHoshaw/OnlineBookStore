import { LightningElement, api, wire} from 'lwc';
import { getFieldValue, getRecord, notifyRecordUpdateAvailable} from "lightning/uiRecordApi";
import getBookDetails from '@salesforce/apex/BookDetailController.getBookDetails';
import getAuthorsByBookId from '@salesforce/apex/AuthorController.getAuthorsByBookId'; 
import getAuthors from '@salesforce/apex/BookDetailController.getAuthorsByBookId';
import updateUpvote from '@salesforce/apex/BookDetailController.updateUpvote'; 
import getUpvoteStatus from '@salesforce/apex/BookDetailController.getUpvoteStatus'; 
import BOOK_TITLE from "@salesforce/schema/Book__c.Title__c";
import GENRE from "@salesforce/schema/Book__c.Genre__c";
import LENGTH from "@salesforce/schema/Book__c.Length__c";
import SUMMARY from "@salesforce/schema/Book__c.Summary__c";
import SERIESNUMBER from "@salesforce/schema/Book__c.Series_Number__c";
import LANGUAGE from "@salesforce/schema/Book__c.Language__c";
import PUBLISHDATE from "@salesforce/schema/Book__c.Publish_Date__c";
import AGERATING from "@salesforce/schema/Book__c.Age_Rating__c";
import SERIES from "@salesforce/schema/Book__c.Series__r.Name";
import PUBLSIHER from "@salesforce/schema/Book__c.Publisher__r.Name";
import RATING from "@salesforce/schema/Book__c.Average_Rating__c";
import PICTURE from "@salesforce/schema/Book__c.Picture__c";
import UPVOTE from "@salesforce/schema/Book__c.Unique_Upvotes_per_User__c";
import USER_ID from '@salesforce/user/Id';


export default class BookDetail extends LightningElement {
        //@api this means recordId is coming from another source or from parent to child record - public - this record will be visible not only in this class
        //@api recordId - we will use it in our component in Portal
        //@api recordId  - look at xml where we use it 
        //we declare a property recordId, but we can assign value to it in defferent lwc - in portal we will assign {!recordId}
        //@api recordId , recordLimit - look at xml where we use it 
        // in the portal, we will provide a value of bookId {!bookId}
        // {!bookId} is a merge field which will be id of the  current record being displayed.Merge fields are placeholders that Salesforce replaces with actual values at runtime.   
        @api recordId;

    
        authors = [];
        FIELDS = [BOOK_TITLE, GENRE, LENGTH, SUMMARY, SERIESNUMBER, LANGUAGE, PUBLISHDATE, AGERATING, SERIES,PUBLSIHER, RATING, PICTURE, UPVOTE];

        // letting us pull records from the backend. If we use wire, if there are any changes, it will update automatically without need to refresh the page
        @wire(getRecord, { recordId: "$recordId", fields: "$FIELDS"})
        book;
        upvoteIcon = "utility:dislike";
       @wire(getUpvoteStatus, { bookId: '$recordId', userId: USER_ID })
        wiredUpvoteStatus({ error, data }) {
          if (data) {
              this.upvoteIcon = data ? "utility:like" : "utility:dislike";
          } else if (error) {
            console.error('Error fetching upvote status:', error);
        }
    }


      //   connectedCallback - it is teling the system to execute everything that it inside when page is loading
      //  becasue we are using Controller to get child records (related lists record) 
      //   we need to call our function from getReviewsByBookId from the backend(Apex class), so we can't just write method name, we need to use connectedCallBakc, async and wait 
       async connectedCallback() {
        console.log(this.recordId);
            this.authors = await getAuthors({bookId: this.recordId});
            console.log(this.authors);
            }
        async handleclickUpvote(event){
          this.upvoteIcon = this.upvoteIcon === "utility:like" ? "utility:dislike" : "utility:like";
          await updateUpvote({bookId: this.recordId, userId: USER_ID});
          await notifyRecordUpdateAvailable([{recordId: this.recordId}]);
        }    
    //      async handleclickUpvote(event) {
    //     try {
    //         await updateUpvote({ bookId: this.recordId, userId: USER_ID });
    //         this.upvoteIcon = this.upvoteIcon === "utility:like" ? "utility:dislike" : "utility:like";
    //         await notifyRecordUpdateAvailable([{recordId: this.recordId}]);
    //     } catch (error) {
    //         console.error('Error updating upvote:', error);
    //     }
    // }

      //      await - wait until it winihshes running

          get title() {
            return getFieldValue(this.book.data, BOOK_TITLE);
          }

          get genre() {
            return getFieldValue(this.book.data, GENRE);
          }

          get length() {
            return getFieldValue(this.book.data, LENGTH);
          }

          get summary() {
            return getFieldValue(this.book.data, SUMMARY);
          }

          get seriesnumber() {
            return getFieldValue(this.book.data, SERIESNUMBER);
          }

          get language() {
            return getFieldValue(this.book.data, LANGUAGE);
          }

          get publishdate() {
            return getFieldValue(this.book.data, PUBLISHDATE);
          }

          get agerating() {
            return getFieldValue(this.book.data, AGERATING);
          }

          get series() {
            return getFieldValue(this.book.data, SERIES);
          }

          get publisher() {
            return getFieldValue(this.book.data, PUBLSIHER);
          }

          get rating() {
            return getFieldValue(this.book.data, RATING);
          }

          get picture() {
            return getFieldValue(this.book.data, PICTURE);
          }

          get upvote() {
            return getFieldValue(this.book.data, UPVOTE)
          }

    }    


// <!-- HW Oct4: Create upvotes funcitonality. User can click 'like' icon under review of someone and after clicking, Upvotes__c field wil icnrease +1.
// Think about how to make unique for user, so user can't click it twice -->
// <!-- 1.Add icon upvote  to bookDetail.js code https://www.lightningdesignsystem.com/icons/-->
// <!-- 2.Add icon upvote  to bookDetail.html code-->
// <!-- 3.Add method 'handleClickUpvote' similar to handleClickStar to addReview.js  -->
// <!-- 4.Add method updateUpvote to BookDetailController.cls to update Upvote field on the Book object-->


//1.Fix Rating in Review
//2.Validate avg rating on BookDetail with different user
//3.Fix upvote icone