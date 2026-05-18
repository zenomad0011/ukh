function validate()
{


var error="";
var results=0;
if (document.forms[0].UserInfo==""){

	error+="the name field is required! \n";
	document.getElemntByID("UserInfo").stle.backgroundcolor="yellow";
}
else{
    document.getElementById("UserInfo").style.backgroundColor="white";
    var name=document.forms[0].UserInfo.value;
}



document.forms[0].thisScore.value=results;
if(error==""){
	alert('your score is:' +result+ 'out of 5 \n the resultand answers will be sent to the server');
	return true;
}
else{
	alert(error);
	return false;
}

}