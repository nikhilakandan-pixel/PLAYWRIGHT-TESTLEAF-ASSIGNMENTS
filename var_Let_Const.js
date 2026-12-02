const browserVersion="Chrome";

function getBrowserVersion()

{

if(browserVersion=="Chrome") 

// compares the browserVersion with var BrowserVersion declared in if block as var variable is moved to top(only declaration moved not initilaization) so value of local variable=undefined
// when undeined=="Chrome"->false , will not enter if block   
    {

var browserVersion="It is a chrome browser from var keyword inside if block" ; // not executed
console.log("var printed inside block:"+browserVersion); // not executed

}

console.log("var printed outside block:"+browserVersion);// var inside the function is function scoped so it is accessible outside the if block but inside the function.


}

function LetKeyword(){

    if  (browserVersion=="Chrome")// let is block scoped so it is accessible only inside the { } where it was declared
                                  // compares the Browserversion (Global) which is chrome
                                  //chrome=chrome (condition true)
        
        {

let browserVersion="It is a chrome browser from let keyword inside if block" ;
console.log("let printed inside block:"+browserVersion);// let block variable printed
}

console.log("let printed outside block:"+browserVersion); //let browserVersion is block scoped so not accessible
                                                          // so it will print the global variable value which is chrome
   
}

getBrowserVersion();
LetKeyword();