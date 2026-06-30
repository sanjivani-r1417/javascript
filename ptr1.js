// var ptr=""

// for(i=1;i<=4;i++)
// {
//     for(j=1;j<=4;j++)
//     {
//         ptr+="* "
//     }
//     ptr+="\n"
// }
// console.log(ptr);

// var p=""
// for(i=1;i<=4;i++)
// {
//     for(j=1;j<=i;j++)
//     {
//         ptr+="* "
//     }
//     ptr+="\n"
// }
// console.log(ptr);


// var pt=""
// for(i=1;i<=4;i++)
// {
//     for(j=4;j>=i;j--)
//     {
//         pt+="* "
//     }
//     pt+="\n"
// }
// console.log(pt);

// var ptr=""
// for(i=1;i<=6;i++)
// {
//     for(j=5;j>=i;j--)
//     {
//         ptr+=" "
//     }
//     for(k=1;k<=i*2-1;k++)
//     {
//         ptr+="*"
//     }
//     ptr+="\n"
// }
// console.log(ptr);
// var p1=""
// for(i=5;i>=1;i--)
// {
//     for(j=5;j>=i;j--)
//     {
//         p1+=""
//     }
//     for(k=1;k<=i*2-1;k--)
//     {
//         p1+="* "
//     }
//     p1+="\n"
// }
// console.log(p1);

var ptr=""

for(i=1;i<=5;i++)
{
    for(j=1;j<=5;j++)
    {
        if(i==1||i==5||j==1||j==5)
        {
            ptr+="* "
        }
        else
        {
            ptr+=" "
        }
    }
    ptr+="\n"
}

var ptr=""
for(i=1;i<=6;i++)
{
    for(j=1;j<=5;j++)
    {
        if(i==1||i==6||j==1||j==6)
        {
            ptr+="* "
        }
        else
        {
            ptr+=" "
        }
    }
    ptr+="\n"
}