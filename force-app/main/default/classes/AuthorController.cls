public with sharing class AuthorController {
    public AuthorController(){

    }

    @AuraEnabled
    public static List<Author__c> getAuthorsByBookId(Id bookId, String currentCreatedDate, Integer recordLimit, String action){
        try {
            if(recordLimit > 200){
                recordLimit = 200;
            }
            String dateClause = '';
            Datetime createdDate;

            if (currentCreatedDate != null) {
                createdDate = Datetime.valueOf(currentCreatedDate.replace('T', ' ').replace('Z', ''));
                if(action == 'next') {
                    dateClause = ' AND CreatedDate > :createdDate';
                } else if(action == 'previous'){
                    dateClause = ' AND CreatedDate < :createdDate';
                }
            }

             String query = 'SELECT Id, CreatedDate FROM Author__c WHERE Book__c = :bookId' + dateClause + ' ORDER BY CreatedDate limit ' + String.valueOf(recordLimit);
            return Database.query(query);
            

        } catch (Exception e) {
            throw new AuraHandledException(e.getMessage());
        }
    }

    @AuraEnabled
    public static Integer numberOfAuthors(Id bookId){
        try {
            return [SELECT COUNT() FROM Author__c WHERE Book__c = :bookId];
        } catch (Exception e) {
            throw new AuraHandledException(e.getMessage());
        }
    }
}