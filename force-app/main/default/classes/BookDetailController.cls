public with sharing class BookDetailController {

    @AuraEnabled
    //@AuraEnabled - we can use this from lwc
  public static Book__c getBookDetails(Id recordId){

    return [SELECT Id, Name, Title__c, Age_Rating__c, Genre__c, Language__c, Length__c,
    Publish_Date__c, Publisher__c, Rating__c, Series__c, Series_Number__c, Summary__c
    FROM Book__c  WHERE Id = :recordId];
  }
  @AuraEnabled
  public static List<Author__c> getAuthorsByBookId(Id bookId){
    
    try {
      if(String.isBlank(bookId)) {
        throw new AuraHandledException('Book ID is required');
      }
      return [SELECT Id, Name FROM Author__c WHERE Book__c = :BookId];
    } catch (Exception e) {
      throw new AuraHandledException(e.getMessage());
    }
  }

@AuraEnabled
public static void updateUpvote(Id bookId, Id userId) {
    try {
        // Query for existing junction object record
        List<UserBookRelation__c> existingUpvotes = [
            SELECT Id, UniqueUpvote__c 
            FROM UserBookRelation__c 
            WHERE Book__c = :bookId AND User__c = :userId 
            LIMIT 1
        ];

        // Declare a variable to hold the upvote record
        UserBookRelation__c upvoteRecord;

        // Check if an upvote record already exists
        if (!existingUpvotes.isEmpty()) {
          //If UniqueUpvote__c is currently true, !UniqueUpvote__c will be false.
          //If UniqueUpvote__c is currently false, !UniqueUpvote__c will be true.
            // If exists, get the first (and only) record
            upvoteRecord = existingUpvotes[0];
            // Toggle the UniqueUpvote checkbox
            //If UniqueUpvote__c is currently true, !UniqueUpvote__c will be false.
          //If UniqueUpvote__c is currently false, !UniqueUpvote__c will be true.
            upvoteRecord.UniqueUpvote__c = !upvoteRecord.UniqueUpvote__c;
        } else {
            // If no record exists, create a new one
            upvoteRecord = new UserBookRelation__c(
                Book__c = bookId,         // Set the Book ID
                User__c = userId,         // Set the User ID
                UniqueUpvote__c = true    // Set UniqueUpvote__c to true for a new upvote
            );
        }

        // Insert new record or update existing one
        upsert upvoteRecord;

    } catch (Exception e) {
        // If any error occurs, throw an AuraHandledException
        throw new AuraHandledException(e.getMessage());
    }
}

@AuraEnabled(cacheable=true)
public static Boolean getUpvoteStatus(Id bookId, Id userId) {
    List<UserBookRelation__c> existingUpvotes = [
        SELECT Id, UniqueUpvote__c 
        FROM UserBookRelation__c 
        WHERE Book__c = :bookId AND User__c = :userId 
        LIMIT 1
    ];
    return !existingUpvotes.isEmpty() && existingUpvotes[0].UniqueUpvote__c;
}

}



//========================================
// HW Dec 13: create unit tests 









//create unit tests
//1.Questions: 
//we can't create unit tests for void methods, right?