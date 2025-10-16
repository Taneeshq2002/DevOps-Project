const mongoose=require("mongoose");

const ItemSchema=new mongoose.Schema({
itemId: {
      type: String,
      required: true,
      unique: true,
    },
    itemName:{
        type:String,
        required:true
    }
}
    
);

module.exports=new mongoose.model("Item",ItemSchema);