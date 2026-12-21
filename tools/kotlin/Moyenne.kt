fun main() {
    val notes = generateSequence(::readLine)
        .map { it.trim().split(" ").mapNotNull(String::toDoubleOrNull) }
        .filter { it.size == 2 }.toList()
    val total = notes.sumOf { it[1] }
    if (total <= 0) println("Aucune note")
    else println("Moyenne : %.2f/20".format(notes.sumOf { it[0] * it[1] } / total))
}
