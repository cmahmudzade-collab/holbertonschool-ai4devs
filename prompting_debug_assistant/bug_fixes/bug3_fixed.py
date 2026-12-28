def get_item(items, index):
    selected_item = items[index]
    return selected_item


def main():
    fruits = ["Apple", "Banana", "Orange"]
    index = 0

    result = get_item(fruits, index)

    assert result == "Apple"

    print("Selected item:", result)
    print("Test passed!")


if __name__ == "__main__":
    main()
