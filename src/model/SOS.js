import mongoose from "mongoose";

const SOSSchema = new mongoose.Schema({
    userId:{type:mongoose.Schema.Types.ObjectId, ref:"User",required:true},
    
    location:{
        lat: {type:Number, required:true},
        lng: {type:Number, required:true}
    },
      
    type:{type:String ,enum:["manual","auto_health","auto_driving","caretaker","safe_zone","help_triger"], default:"manual"},
    message:{type:String},

    // for volenteers and police who accepted the SOS

    acceptedVolunteers:[
        {
            volunteerId:{type:mongoose.Schema.Types.ObjectId, ref:"User"},
            status:{type:String, enum:["accepted","arrived","cancelled","on_the_way"], default:"accepted"},
            acceptedAt:{type:Date, default:Date.now},
            arrivedAt:{type:Date}
        }
    ],

    acceptedPolice:[
        {
            policeId:{type:mongoose.Schema.Types.ObjectId, ref:"User"},
            status:{type:String, enum:["accepted","arrived","cancelled","on_the_way"], default:"accepted"},
            acceptedAt:{type:Date, default:Date.now},
            arrivedAt:{type:Date}
        }   
    ],

      isPoliceAssigned: { type: Boolean, default: false },

        situationStatus: {
    type: String,
    enum: ["pending", "in_progress", "under_control_by_volunteer", "under_police_control", "completed"],
    default: "pending"
  },

    controlledBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },

     caretakersNotified: { type: Boolean, default: false },


},{ timestamps: true });

export default mongoose.model("SOS", SOSSchema);