basic.forever(function () {
	def game():
        print("Welkom bij het geheime code-spel!")
            print("Je staat voor een gesloten deur.")
                print("Om te ontsluiten, moet je de juiste code invoeren.")

                    geheime_code = "101010"
                        poging = input("Voer de code in: ")

                            if poging == geheime_code:
                                    print("De deur gaat open! Je hebt gewonnen! 🎉")
                                        else:
                                                print("Fout! De deur blijft gesloten. Probeer het opnieuw.")
                                                        game()  # Blijft vragen totdat de juiste code wordt ingevoerd

                                                        # Start het spel
                                                        game()
})
