window.AbrakaScenes={
campus:{id:"campus",name:"DELTA STATE · ABRAKA",width:46,height:34,world:"physical",spawn:{x:22,y:18},
roads:[{x:0,y:16,w:46,h:3},{x:20,y:0,w:4,h:34},{x:4,y:7,w:38,h:2},{x:6,y:27,w:35,h:2}],
buildings:[
{id:"gate",name:"CAMPUS GATE",x:18,y:11,w:8,h:4,kind:"gate",colour:"#d8b777",roof:"#a75b43",door:{x:22,y:15},interior:null},
{id:"library",name:"UNIVERSITY LIBRARY",x:4,y:4,w:8,h:6,kind:"library",colour:"#e6d9b8",roof:"#687e83",door:{x:8,y:10},interior:"library"},
{id:"hostel",name:"STUDENT HOSTEL",x:30,y:4,w:9,h:7,kind:"hostel",colour:"#dfb982",roof:"#a85c48",door:{x:34,y:11},interior:"hostel"},
{id:"buka",name:"MAMA EJIRO'S BUKA",x:30,y:24,w:8,h:5,kind:"buka",colour:"#e8c58b",roof:"#b85d3e",door:{x:34,y:29},interior:"buka"},
{id:"admin",name:"ADMIN BLOCK",x:4,y:22,w:9,h:5,kind:"admin",colour:"#e1d6b9",roof:"#8a6e5b",door:{x:8,y:27},interior:"admin"},
{id:"lab",name:"SCIENCE LAB",x:15,y:2,w:8,h:4,kind:"lab",colour:"#d9dfd0",roof:"#66828a",door:{x:19,y:6},interior:null}
],
props:[{kind:"football",x:14,y:29},{kind:"water-tank",x:39,y:7},{kind:"bench",x:14,y:11},{kind:"notice",x:15,y:21},{kind:"busstop",x:40,y:17},{kind:"stall",x:4,y:17}],
},
library:{id:"library",name:"UNIVERSITY LIBRARY",width:20,height:14,world:"physical",interior:true,spawn:{x:10,y:11},room:"#d8d0b9",walls:"#d7c6a2",props:[{kind:"shelf",x:3,y:4},{kind:"shelf",x:8,y:4},{kind:"shelf",x:13,y:4},{kind:"desk",x:7,y:9},{kind:"desk",x:12,y:9},{kind:"notice",x:17,y:7}],npcs:[{id:"librarian",name:"Mrs Oghene",role:"Librarian",x:10,y:7,shirt:"#547a74",hair:"#211a17",line:"Please keep your voice down. You can browse the shelves or check the digitisation notice."}]},
hostel:{id:"hostel",name:"STUDENT HOSTEL",width:18,height:13,world:"physical",interior:true,spawn:{x:9,y:10},room:"#c5a77e",walls:"#b98e6a",props:[{kind:"bed",x:4,y:5},{kind:"bed",x:12,y:5},{kind:"desk",x:8,y:8},{kind:"fan",x:9,y:3}],npcs:[{id:"roommate",name:"Kelechi",role:"Roommate",x:9,y:6,shirt:"#477f79",hair:"#211a17",line:"You can rest here. The campus gets busy in the afternoon."}]},
buka:{id:"buka",name:"MAMA EJIRO'S BUKA",width:17,height:12,world:"physical",interior:true,spawn:{x:8,y:9},room:"#c6a47d",walls:"#8b654e",props:[{kind:"counter",x:8,y:3},{kind:"table",x:4,y:7},{kind:"table",x:12,y:7}],npcs:[{id:"mama-ejiro",name:"Mama Ejiro",role:"Food vendor",x:8,y:5,shirt:"#c65c42",hair:"#211a17",style:"wrap",line:"Sit down, my dear. Hot rice is ready."}]},
admin:{id:"admin",name:"ADMIN BLOCK",width:16,height:12,world:"physical",interior:true,spawn:{x:8,y:9},room:"#d9d4c5",walls:"#c8b99d",props:[{kind:"desk",x:4,y:5},{kind:"desk",x:11,y:5},{kind:"notice",x:8,y:2}],npcs:[{id:"clerk",name:"Mr Efe",role:"Administrative staff",x:8,y:4,shirt:"#586c88",hair:"#211a17",line:"If you need information about campus, check the notice board."}]}
};