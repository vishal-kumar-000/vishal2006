      let box = document.querySelectorAll(".box,p");
      console.log(box);
      let a = navigator;
      console.log(a);

      // connect with appcode
      function one(){
           let appCode  = a.appCodeName;
           box[1].innerHTML = `the AppCode Name :: ${appCode}`
      }
      one();

      // conncet the bluettoh
       let btn = document.querySelector(".btn");
      console.log(btn);
      function two(){
       btn.addEventListener("click",()=>{
          let blue = a.bluetooth.requestDevice({
            acceptAllDevices:true
          })
            console.log(blue);
        });
      }
      two();



      // get system lanugage
      function three(){
        let lang  = a.language;
        console.log(lang);
        box[2].innerHTML = `the Language:: ${lang}`;
      }
      three();
     

      function four(){
        let loc = a.geolocation.getCurrentPosition((position)=>{
         const latitude = position.coords.latitude;
      const longitude =   position.coords.longitude;
      console.log("Latitude:", latitude);
      console.log("Longitude:", longitude);

        })
        
      }
      four();

      // access the video camera
     let btn1 = document.querySelector(".btn-1");
     console.log(btn1);
     let video = document.querySelector("#video");
      function five(){
       btn1.addEventListener("click",()=>{
          let camera = a.mediaDevices.getUserMedia({
            video : true,
          });
         
         video.srcObject = camera;
       })

    }
      five();

   



  
       // get alll data upi fake json data
        function api() {
            let table = document.querySelectorAll("thead,tbody");
            console.log(table);

            let url = fetch("https://jsonplaceholder.typicode.com/posts")
            url.then((res) => {
                return res.json();

            }).then((url) => {
                console.log(url);

                let newOne = url.map((item) => {
                    return `<tr>
                           <td>${item.userId}</td>
                           <td>${item.id}</td>
                           <td>${item.title}</td>
                        </tr>`;

                });
                table[1].innerHTML = newOne.join("");
                let complete = url.map((d) => {
                    if (d.userId % 2 == 0) {
                        return `<tr>
                           <td class="one">${d.userId}</td>
                           <td>${d.id}</td>
                           <td>${d.title}</td>
                        </tr>`;
                    }
                    else {
                        return `<tr>
                           <td>${d.userId}</td>
                           <td>${d.id}</td>
                           <td>${d.title}</td>
                        </tr>`;
                    }

                });
                
                table[1].innerHTML = complete.join("");
            });
           
           
           

        }
        api();

         let input = document.querySelector("input");
        console.log(input);
         let h3 = document.querySelector("h3");
         
        function data() {
            input.addEventListener("input", () => {
                console.log(input.value);
                let a = input.value;
                h3.innerHTML = `${a}`;
            })

        }

        data();
