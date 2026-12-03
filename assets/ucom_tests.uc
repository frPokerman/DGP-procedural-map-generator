define ASSET dummy_room inherit room
{
    width = 3
    height = 3
    preview_bg = {
        R = 0
        G = 0
        B = 0
    }
}

# May be equivalent to this

define ASSET dummy_room inherit room(3, 3, Color(0, 0, 0))