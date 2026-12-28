#include <stdio.h>

int calculate_average(int numbers[], int size) {
    int total = 0;

    for (int i = 0; i < size; i++) {
        total += numbers[i];
    }

    int average = total / size;

    return average;
}

int main() {
    int numbers[] = {10, 20, 25};
    int size = 3;

    int result = calculate_average(numbers, size);

    printf("Average: %d\n", result);

    return 0;
}
