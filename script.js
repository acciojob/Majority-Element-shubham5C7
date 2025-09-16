//your code here
    function MajorityElement(array){
        let cand=0;
        let count=0;

        for(let arr of array){
            if(count===0){
                cand = arr;
                count=1;
            }else if(cand===arr){
             count++;
            }else{
                count--;
            }
        }
   return cand;
    }
  let res=  MajorityElement([2, 1, 2]);