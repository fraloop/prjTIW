 module.exports = {
    updateChangesValidator : (originalList, newList) => {
        const updateList ={};
        for(i = 0; i<originalList.length ; i++){
            if(originalList[i] == newList[i]){updateList[i] = originalList[i]}
            else{updateList[i] = newList[i]}
        }
        return updateList;
        
    }
}