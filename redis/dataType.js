const client=require('./client');

async function init(){
  await client.set("val","hello form nodejs2");
  await client.set("msg","hello form nodejs3");
  await client.set("msg:1","hello form nodejs");
  await client.set("user:1","{name:'Prashant',age:23}");
  await client.set("user:2","{name:'chandan',age:23}");
  // await client.lpush("fruits","apple");
  // await client.lpush("fruits","banana");
  // await client.lpush("sports","cricket");
  await client.sadd("ip",2);
  await client.sadd("own",2);
  const val=await client.get("msg:1");
  console.log(val);
}

init();