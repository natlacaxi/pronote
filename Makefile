.PHONY: build serve c clean
build:
	python3 tools/build.py
serve: build
	python3 -m http.server 5500 -d site
c:
	mkdir -p bin && $(CC) -Wall -O2 tools/c/moyenne.c -o bin/moyenne
clean:
	rm -rf bin
