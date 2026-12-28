def get_item(items, index):
    selected_item = items[index]
    return selected_item


def main():
    fruits = ["Apple", "Banana", "Orange"]
    index = 5

    result = get_item(fruits, index)

    print("Selected item:", result)


if __name__ == "__main__":
    main()
