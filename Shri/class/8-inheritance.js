class Parent {
  name = "Anju";
  parentMethod() {
    console.log("Inside Parent Method");
  }
}
class Child extends Parent {
  childMethod() {
    console.log("Inside Child Method");
  }
}

const p = new Parent();
p.parentMethod();

const c = new Child();
c.parentMethod();
c.childMethod();
console.log(c.name);
