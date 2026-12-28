#include <stdio.h>

double calculate_average(int numbers[], int size) {
    int total = 0;

    for (int i = 0; i < size; i++) {
        total += numbers[i];
    }

    double average = (double) total / size;

    return average;
}

int main() {
    int numbers[] = {10, 20, 25};
    int size = 3;

    double result = calculate_average(numbers, size);

    printf("Average: %.2f\n", result);

    if (result >= 18.32 && result <= 18.34) {
        printf("Test passed!\n");
    } else {
        printf("Test failed!\n");
        return 1;
    }

    return 0;
}
