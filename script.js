var DataAPI=new XMLHttpRequest();
DataAPI.open("GET","https://api.themoviedb.org/3/trending/movie/week?api_key=f1aca93e54807386df3f6972a5c33b50")
DataAPI.send();

var MovieList;

DataAPI.addEventListener("readystatechange",function()
{
    if(DataAPI.readyState==4 && DataAPI.status==200)
    {
       MovieList=JSON.parse(DataAPI.response).results;
    //    console.log(MovieList); 
    DisplayMovieList();
    }
})

function DisplayMovieList()
{
    var Box=``;
    for(var i=0;i<MovieList.length;i++)
    {
        Box+=`<div class="col-md-3">
        <div class="Movies position-relative">
       <img src="https://www.themoviedb.org/t/p/w220_and_h330_face${MovieList[i].poster_path}" class="w-100"></img>

        <h4>${MovieList[i].title.split(" ").slice(0,3).join(" ")} </h4>
        <p>${MovieList[i].overview.split(" ").slice(0,7).join(" ")} </p>
        <div class="vote bg-success p-2 font-weight-bolder position-absolute">${MovieList[i].vote_count}</div>
        </div>
        </div>`
    }
    document.getElementById("RowData").innerHTML=Box;
}