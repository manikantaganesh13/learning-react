import java.util.*;

public class Main {
    public static void main(String[] args){
    //    String[][] input = {{"JFK","LAX"}, {"LAX","SFO"},{"SFO","JFK"}};

       String[][] input = {{"JFK","SFO"}, {"JFK","ATL"},{"SFO","ATL"},{"ATL","JFK"},{"ATL","SFO"}};
       
        List<String> temp = new ArrayList<>();

        List<String> result = new ArrayList<>();    
        String source = "JFK";

       for(int i=0;i<input.length;i++){
            
            if(input[i][0]==source){
                result.add(source);
                source = input[i][1];
            }
       }

       result.add(source);

       System.out.println(result);
       
    }    
}
