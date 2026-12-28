def check_voting_age(age):
    if age >= 18:
        print("You are eligible to vote.")
    else:
        print("You are not eligible to vote.")


def main():
    age = int(input("Enter your age: "))
    check_voting_age(age)


if __name__ == "__main__":
    main()
