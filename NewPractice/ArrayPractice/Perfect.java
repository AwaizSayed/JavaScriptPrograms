class Perfect
{
    //check_per method will be used for gathering and displaying all the Perfect numbers in provided range
    void check_per(int start, int stop)
    {
        
        int sum = 0, perfectNumbers[] = new int[100],a = 0;
        //for loop is to be used for iterating through starting point to end point in order to find Perfect number
        for(int i = start;i <= stop; i++)
        {
            //This for loop is used to find Perfect number
            System.out.println("Entered 1");
            for(int j = 1; j < i; j++)
            {
                System.out.println("Entered 2");
                //if statement is used for validating the condition for adding numbers in order to know at last whether number is Perfect number or not
                if(i % j == 0)
                {
                    sum = sum + j;
                    System.out.println("Came");
                }
                else
                {
                    //if statement is used for checking whether sum of number equals to current number or not
                    if(sum == i)
                    {
                        perfectNumbers[a] = i; //adding number to perfect numbers array
                        a++;  //incrementing a to make use of it for adding new perfect number in array's another index position
                        sum = 0; //making value of sum as 0 to use it freshly again for finding perfect number in another iteration
                        System.out.println("Added");
                    }
                    else
                    {
                        sum = 0; //making value of sum as 0 to use it freshly again for finding perfect number in another iteration
                        System.out.println("Rejected");
                    }
                }
                
            }
        }
        //Displaying all the perfect numbers which is found in provided range
        System.out.println("Total perfect numbers found in provided range:-");
        for(int i = 0; i < perfectNumbers.length; i++)
        {
            //to check whether there is number or not in an array's index
            if(perfectNumbers[i] != 0)
            {
                System.out.println(i);
                System.out.println(perfectNumbers[i]);     
            }
           
        }
    }
    
    public static void main(String args[])
    {
        //making object of Perfect class
        Perfect pft = new Perfect();
        
        //Passing arguments to check_per method of Perfect class
        pft.check_per(1,100);
        // check_per(1,9);
    }
}