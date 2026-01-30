public with sharing class ReviewController {
    //this will control all front end displayed on the reviews 
     public ReviewController() { // this is a constructor
    }
    //@AuraEnabled this allows this method to be called from LWC (BookReviews in our case)
    //also in BookReview we need to import this function in order to be it accessible
    @AuraEnabled
    //created date will be used  for sorting reviews

    //this method will return list of reviews related to current book
    public static List<Reviews__c> getReviewsByBookId(Id bookId, String currentCreatedDate, Integer recordLimit, String action){
        try {
            if(recordLimit > 200){
                recordLimit = 200;
            }    
            //If currentCreatedDate is not blank, dateClause is set to filter reviews created after the specified date. 
            //For example: we have 1 record created on Monday, 1 record - Tuesday, 1 record on Wednesday, 1 Thursday. I want to show 3 records in a time. So on the first page, my created data will be NULL, since I am on the first page.
            //But, when I want Thursday, Friday on the next page, when I click Next, I should say where Created Date is > Wednesday, it gives us TH, FR. When I call for the second page, I gonna pass BookId, currentCurrentDate will be Wednesday and myRecordLimit = 3
            String dateClause  = '';
            Datetime createdDate;
            //we are checking if we are on the first page where currentCreatedDate will be null, 
            //if it is NOT null, we will add AND CreatedDate > :currentCreatedDate, in our example Wednesday was displayed on the page, so we need to see the records that are displayed after Wednesday
            //so on the first page we do not specify from what  from record to start with (we filter it in the query by created date) since it is first page, and limit to a number of records will be set manually through the ui in portal (see explanation in bookReview.js and xml file). We will 
            //on the every next page we start to display review which created date > than created date of last review that was displayed on the previous page which is 'currentCreatedDate'
            if (currentCreatedDate != null) {
                createdDate = Datetime.valueOf(currentCreatedDate.replace('T', ' ').replace('Z', ''));//translating to the Salesforce format
                //aading next and previous condition to determine what should be dispalyd when next or previous buttton is clicked
                if (action == 'next') {
                    dateClause = ' AND CreatedDate > :createdDate';
                } else if(action == 'previous'){
                    dateClause = ' AND CreatedDate < :createdDate';
                }
            }
            //getting reviews that related to current Book
            //we do not have to include : before recordLimit, since it is an Integer, if was String, we should
            String query = 'SELECT Id, CreatedDate FROM Reviews__c WHERE Book__c = :bookId' + dateClause + ' ORDER BY CreatedDate limit ' + String.valueOf(recordLimit);
            return Database.query(query);
            
        } catch (Exception e) {
            throw new AuraHandledException(e.getMessage());
        }

    }
    //AuraEnabled - let us acc pess it for LWC component
    @AuraEnabled
    public static Integer numberOfReviews(Id bookId){
        try {
            return [SELECT COUNT() FROM Reviews__c WHERE Book__c = :bookId];

        } catch (Exception e) {
            throw new AuraHandledException(e.getMessage());
        }
    } 
    @AuraEnabled
    public static void addReview(Id id, String review, Integer rating){
        try {
            if(id != null && String.isNotBlank(review)){
                Reviews__c reviewOfBook = new Reviews__c();
                reviewOfBook.Review__c = review;
                reviewOfBook.Book__c = id;
                reviewOfBook.Rating__c = rating;	
                insert reviewOfBook;
            }
        } catch (Exception e) {
            throw new AuraHandledException(e.getMessage());
        }
    }



    }