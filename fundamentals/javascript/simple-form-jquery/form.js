function add_user() {
    var user = {
        username: prompt(),
        email: prompt(),
        password: prompt()
    }

    var body = document.getElementsByTagName("body")[0]
    table = document.createElement("table")
    tableBody = document.createElement("tbody")

    row = document.createElement("tr")

    for (var key in user) {
        var value = user[key]
        curr_cell = document.createElement("td")
        curr_text = document.createTextNode(value)
        curr_cell.appendChild(curr_text)
        row.appendChild(curr_cell)
    }
    tableBody.appendChild(row)
    body.appendChild(tableBody)

    // var usernametd = document.createElement("td")
    // var user_text = document.createTextNode(username)
    // var emailtd = document.createElement("td")
    // var email_text = document.createTextNode(email)
    // var passwordtd = document.createElement("td")
    // var pass_text = document.createTextNode(password)

    // usernametd.appendChild(user_text)
    // emailtd.appendChild(email_text)
    // passwordtd.appendChild(pass_text)

    // row.appendChild(usernametd)
    // row.appendChild(emailtd)
    // row.appendChild(passwordtd)

    // tableBody.appendChild(row)
    // table.appendChild(tableBody)
    // body.appendChild(table)


    // console.log(`${username} ${email} ${password}`)


}

