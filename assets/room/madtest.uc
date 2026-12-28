define ASSET madtest@Mad inherit room
{
    width = 3
    height = 3
    preview_bg = Color(0, 0, 255)
}

/*

    Here be dragons!

*/ define ASSET madtest2@Madis inherit Mad(
    5
)

define ASSET madtest3@Med {
    obj = {
        a = 3 # This is a safe comment ^^
    }

    b = "Hello is @world"
    c = ""
    # There should be 2 linefeeds \n
}