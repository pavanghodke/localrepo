const main = document.getElementById("main");
const dashboardContent = `

<h2>Vasuneo Tech Private Limited</h2>
<p>Har Har Mahadev Om nam: Shivay.</p>
<ul>
    <li>Shiv</li>
</ul>
`;

const technologyContent = `

<div class="tech-box">
    <div class="add-ques">
        <button id="addBtn"> Add New Questions</button>
    </div>
</div>

    <div class="answers">

        <h3>Technology</h3>

    </div>

    <div class="table-box">

        <table>
            <tr>
                <th>#</th>
                <th>Technology lists</th>
                <th>Operations</th>

            </tr>

            <tr>
                <td>1.</td>
                <td>Python</td>
                <td><button>Edit</button></td>

            </tr>

            <tr>
                <td>2.</td>
                <td>Java</td>
                <td><button>Edit</button></td>

            </tr>

            <tr>
                <td>3.</td>
                <td>Javascript </td>
                <td><button>Edit</button></td>


            </tr>

             <tr>
                <td>4.</td>
                <td>React </td>
                <td><button>Edit</button></td>

            </tr>

            <tr>
                <td>5.</td>
                <td>MongoDb </td>
                <td><button>Edit</button></td>

            <tr>
                <td>6.</td>
                <td>Html5 Css3 </td>
                <td><button>Edit</button></td>


            </tr>
            <tr>
                <td>7.</td>
                <td>NodeJs </td>
                <td><button>Edit</button></td>


            </tr>

            <tr>
                <td>8.</td>
                <td>Git & Bit </td>
                <td><button>Edit</button></td>

            </tr>

            <tr>
                <td>9.</td>
                <td>Php </td>
                <td><button>Edit</button></td>

            </tr>

            <tr>
                <td>10.</td>
                <td>c# </td>
                <td><button>Edit</button></td>
            </tr>

            <tr>
                <td>11.</td>
                <td>C++</td>
                <td><button>Edit</button></td>

            </tr>

            <tr>
                <td>12.</td>
                <td>C</td>
                <td><button>Edit</button></td>


            <tr>
                <td>13.</td>
                <td>Database</td>
                <td><button>Edit</button></td>

            </tr>

             <tr>
                <td>14.</td>
                <td>Sql</td>
                <td><button>Edit</button></td>

            </tr>

             <tr>
                <td>15.</td>
                <td>Operating System</td>
                <td><button>Edit</button></td>

            </tr>

             <tr>
                <td>16.</td>
                <td>figma</td>
                <td><button>Edit</button></td>

            </tr>

        </table>

    </div>

    <footer>
        <p>Footer box</p>
    </footer>

<style>

    body {
         margin: 0;
         padding: 0;
         box-sizing: border-box;
         font-family: "Poppins", sans-serif;
}



    .tech-box {
        background-color: rgb(205, 207, 89);
        height: 80px;
        border-radius: 3px;
        display: flex;

}

    .add-ques   {

        border-radius: 3px;
        margin-left: auto;
        margin-top: auto;
        background-color: rgb(177, 109, 85);

 }

 #addBtn {

    height: 50px;


 }



    #addBtn:hover,
    button:hover {
        background-color: rgb(214, 136, 136);

 }

    .answers {

        background-color: rgb(131, 224, 44);


        font-family:"Poppins", sans-serif;
        display: flex;

 }

    #answer-down {
        font-family: "Poppins", sans-serif;
        display: flex;


}

    #addBtn {

        font-size: 14px;
}



    table {

      border-collapse: collapse;

}

    th, td {

      border: 1px solid #0e0c0c;
      text-align: center;
      height: 50px;
      width: 200px;

}

    th {

      background-color: #c9bbbb;
      width: 500px;
}

    footer {
        background-color: rgb(96, 221, 85);

}

</style>

`
const settingsContent = `

      <h2>Settings Page </h2>
      <p>Welcome to the Settings page.</p>
      <label>Username:</label>
      <input type="text" placeholder="Enter username">
      <br> <br>
      <button>Save Settings</button>
`;


document.getElementById("technologyBtn").addEventListener("click", function () {
    main.innerHTML = technologyContent;
});

document.getElementById("dashboardBtn").addEventListener("click",function () {
    main.innerHTML = dashboardContent;
});

document.getElementById("settingsBtn").addEventListener("click", function() {
    main.innerHTML = settingsContent;
});




